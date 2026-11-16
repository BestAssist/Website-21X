"use client";

import { useEffect, useId, useRef, useState } from "react";

const HUBSPOT_SCRIPT_SRC = "https://js.hsforms.net/forms/embed/v2.js";
const HUBSPOT_SCRIPT_ID = "hs-forms-v2-script";

const PORTAL_ID = "5109119";
const REGION = "na1";

/**
 * HubSpot marketing forms used on generic pages. Keys match section intent —
 * keep `formId` values distinct so Try AI and Contact sales never share a form.
 */
const FORM_CONFIG = {
  /** `tryContactSection` — "Experience Structurely AI" flow */
  tryContact: {
    formId: "23147782-c782-4a28-96eb-865acb3bd64e",
  },
  /** `contactHeaderSection` — sales / contact header flow */
  contactHeader: {
    formId: "7b318854-532b-4552-a161-c6e952e13c75",
  },
} as const;

export type HubSpotMarketingFormVariant = keyof typeof FORM_CONFIG;

const DEFAULT_LOAD_ERROR =
  "We could not load the form right now. Please refresh and try again.";

declare global {
  interface Window {
    hbspt?: {
      forms: {
        create: (options: {
          portalId: string;
          formId: string;
          region: string;
          target: string;
        }) => void;
      };
    };
  }
}

/**
 * HubSpot's embed script can mishandle back-to-back `forms.create` calls.
 * Run each mount after the previous one has had a paint to settle.
 */
let hubspotMountChain: Promise<void> = Promise.resolve();

function enqueueHubSpotMount(task: () => void): Promise<void> {
  hubspotMountChain = hubspotMountChain.then(
    () =>
      new Promise<void>((resolve) => {
        try {
          task();
        } finally {
          requestAnimationFrame(() => resolve());
        }
      }),
  );
  return hubspotMountChain;
}

export type HubSpotFormEmbedProps = {
  variant: HubSpotMarketingFormVariant;
  className?: string;
  loadErrorMessage?: string;
  /** Optional accessible name when the same variant appears more than once. */
  ariaLabel?: string;
  /** CSS added inside HubSpot's form iframe (forms drawn in an iframe ignore the page's CSS). */
  iframeCss?: string;
  /** Called with the form once HubSpot has drawn it (e.g. to pre-select a field). */
  onFormReady?: (form: HTMLFormElement) => void;
};

export function HubSpotFormEmbed({
  variant,
  className,
  loadErrorMessage,
  ariaLabel,
  iframeCss,
  onFormReady,
}: HubSpotFormEmbedProps) {
  const [loadError, setLoadError] = useState(false);
  // Kept in a ref: a new callback on every render must not draw the form again.
  const onFormReadyRef = useRef(onFormReady);
  onFormReadyRef.current = onFormReady;
  const idSuffix = useId().replace(/:/g, "");
  const targetId = `hs-form-${variant}-${idSuffix}`;

  useEffect(() => {
    let isMounted = true;
    const { formId } = FORM_CONFIG[variant];

    const createForm = () => {
      void enqueueHubSpotMount(() => {
        if (!isMounted || !window.hbspt?.forms) return;
        const targetElement = document.getElementById(targetId);
        if (!targetElement) return;
        targetElement.innerHTML = "";
        // `onFormReady` is part of HubSpot's embed API but not of the shared `hbspt` type.
        const create = window.hbspt.forms.create as (
          options: Parameters<
            NonNullable<Window["hbspt"]>["forms"]["create"]
          >[0] & {
            onFormReady?: (
              ready: HTMLFormElement | ArrayLike<HTMLFormElement>,
            ) => void;
          },
        ) => void;
        create({
          portalId: PORTAL_ID,
          formId,
          region: REGION,
          target: `#${targetId}`,
          onFormReady: (ready) => {
            // HubSpot passes the form element, or a jQuery wrapper when jQuery is on the page. (A form has a `length`
            // too, its number of fields, so check the tag; `instanceof` fails for forms drawn in an iframe.)
            const form = ("tagName" in ready && ready.tagName === "FORM" ? ready : ready[0]) as HTMLFormElement | undefined;
            if (!form) return;
            onFormReadyRef.current?.(form);
            const doc = form.ownerDocument;
            if (!iframeCss || !doc || doc === document) return;
            const style = doc.createElement("style");
            style.textContent = iframeCss;
            doc.head.appendChild(style);
          },
        });
      });
    };

    const existingScript = document.getElementById(
      HUBSPOT_SCRIPT_ID,
    ) as HTMLScriptElement | null;

    if (window.hbspt?.forms) {
      createForm();
      return () => {
        isMounted = false;
      };
    }

    if (existingScript) {
      existingScript.addEventListener("load", createForm);
      existingScript.addEventListener("error", () => setLoadError(true));
      return () => {
        isMounted = false;
        existingScript.removeEventListener("load", createForm);
      };
    }

    const script = document.createElement("script");
    script.id = HUBSPOT_SCRIPT_ID;
    script.src = HUBSPOT_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.addEventListener("load", createForm);
    script.addEventListener("error", () => setLoadError(true));
    document.body.appendChild(script);

    return () => {
      isMounted = false;
      script.removeEventListener("load", createForm);
    };
  }, [targetId, variant, iframeCss]);

  const label = ariaLabel?.trim();

  return (
    <div
      className={className}
      data-hubspot-form={variant}
      aria-label={label || undefined}
    >
      <div id={targetId} className="hs-form-wrapper w-full" />
      {loadError ? (
        <p className="pt-2 text-center text-[12px] text-red-600">
          {loadErrorMessage || DEFAULT_LOAD_ERROR}
        </p>
      ) : null}
    </div>
  );
}

import type {
  DividerBlock,
  PortableTextBlock,
  TableBlock,
  VideoBlock,
} from "@/data/dummy-news";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { TypedObject } from "@portabletext/types";

type ContentBlock =
  | {
      type: "paragraph";
      segments: { text: string; variant?: "primary" | "bold" }[];
    }
  | { type: "heading"; text: string }
  | { type: "labeled-paragraph"; label: string; text: string }
  | { type: "divider" };

type NewsContentSectionProps = {
  /** Legacy block format (paragraphs, headings, dividers). */
  blocks?: ContentBlock[];
  /** Sanity-style portable text; when provided, this is rendered instead of blocks. */
  content?: Array<PortableTextBlock | VideoBlock | DividerBlock | TableBlock>;
};

function getYouTubeId(input: string): string | null {
  const s = input.trim();
  if (!s) return null;
  if (/^[a-zA-Z0-9_-]{11}$/.test(s)) return s;
  try {
    const u = new URL(s);
    if (u.hostname.includes("youtu.be")) {
      const id = u.pathname.replace("/", "");
      return id || null;
    }
    if (u.hostname.includes("youtube.com")) {
      const id = u.searchParams.get("v");
      if (id) return id;
      const maybe = u.pathname.split("/").filter(Boolean).pop();
      return maybe || null;
    }
  } catch {
    return null;
  }
  return null;
}

function getVimeoId(input: string): string | null {
  const s = input.trim();
  if (!s) return null;
  if (/^\d+$/.test(s)) return s;
  try {
    const u = new URL(s);
    if (u.hostname.includes("vimeo.com")) {
      const id = u.pathname
        .split("/")
        .filter(Boolean)
        .reverse()
        .find((part) => /^\d+$/.test(part));
      return id || null;
    }
  } catch {
    return null;
  }
  return null;
}

function renderVideoBlock(block: VideoBlock, index: number) {
  const key = block._key ?? `video-${index}`;
  const sourceType = block.sourceType;
  const rawEmbed = block.videoUrl?.trim() || block.url?.trim() || "";
  const fileUrl =
    block.videoFileUrl || block.videoFile?.asset?.url || block.url || "";

  let embedSrc: string | null = null;
  const ytId = getYouTubeId(rawEmbed);
  if (ytId) {
    embedSrc = `https://www.youtube.com/embed/${ytId}`;
  } else {
    const vimeoId = getVimeoId(rawEmbed);
    if (vimeoId) embedSrc = `https://player.vimeo.com/video/${vimeoId}`;
  }

  const nativeSrc =
    sourceType === "upload" || block.videoType === "native" ? fileUrl : "";
  const iframeSrc = sourceType === "embed" ? embedSrc : embedSrc;

  return (
    <figure key={key} className="my-2">
      <div className="overflow-hidden rounded-xl border border-[#E5E7EB]">
        {nativeSrc ? (
          <video
            className="h-auto w-full"
            controls
            playsInline
            preload="metadata"
          >
            <source src={nativeSrc} />
          </video>
        ) : iframeSrc ? (
          <div className="aspect-video w-full">
            <iframe
              src={iframeSrc}
              title={block.caption || "Embedded video"}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="px-4 py-3 text-[14px] text-[#646464]">
            Video unavailable
          </div>
        )}
      </div>
      {block.caption ? (
        <figcaption className="mt-2 text-[13px] leading-[20px] text-[#646464]">
          {block.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

function renderTableBlock(block: TableBlock, index: number) {
  const key = block._key ?? `table-${index}`;
  const rows = (block.rows ?? []).filter(
    (row): row is NonNullable<TableBlock["rows"]>[number] => Boolean(row),
  );
  if (rows.length === 0) return null;

  const hasHeader = block.hasHeaderRow !== false;
  const headerRow = hasHeader ? rows[0] : null;
  const bodyRows = hasHeader ? rows.slice(1) : rows;

  const cellClass =
    "border border-[#E5E7EB] px-3 py-2 text-left align-top text-[15px] leading-[24px] tracking-[-0.01em] text-[#202020]";
  const firstColumnClass = "bg-black/2 font-medium";

  return (
    <figure key={key} className="my-2 w-full">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-[15px]">
          {headerRow ? (
            <thead>
              <tr className="bg-[#F9FAFB]">
                {(headerRow.cells ?? []).map((cell, cellIndex) => (
                  <th
                    key={headerRow._key ?? `h-${cellIndex}`}
                    scope="col"
                    className={`${cellClass} bg-black/2 font-medium`}
                  >
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
          ) : null}
          <tbody>
            {bodyRows.map((row, rowIndex) => (
              <tr key={row._key ?? `r-${rowIndex}`}>
                {(row.cells ?? []).map((cell, cellIndex) => (
                  <td
                    key={`${rowIndex}-${cellIndex}`}
                    className={`${cellClass}${cellIndex === 0 ? ` ${firstColumnClass}` : ""}`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {block.caption ? (
        <figcaption className="mt-2 text-[13px] leading-[20px] text-[#646464]">
          {block.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

const bodyTextClass =
  "text-[16px] leading-[26px] tracking-[-0.01em] text-[#202020]";

const newsPortableTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className={bodyTextClass}>{children}</p>,
    h2: ({ children }) => (
      <h2 className="text-heading text-[28px] leading-[36px] font-medium tracking-[-0.02em] md:text-[36px] md:leading-[44px] md:tracking-[-0.03em]">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-heading mt-6 text-[24px] leading-[32px] font-medium tracking-[-0.02em]">
        {children}
      </h3>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className={`${bodyTextClass} my-2 list-disc pl-[1.25em] [li]:pl-0.5`}>
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol
        className={`${bodyTextClass} my-2 list-decimal pl-[1.25em] [li]:pl-0.5`}
      >
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => (
      <li className="marker:text-[#202020]">{children}</li>
    ),
    number: ({ children }) => (
      <li className="marker:text-[#202020]">{children}</li>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-medium text-[#202020]">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    code: ({ children }) => (
      <code className="rounded bg-[#F3F4F6] px-1 py-0.5 text-[0.9em]">
        {children}
      </code>
    ),
    link: ({ value, children }) => {
      const href =
        (value as { href?: string } | undefined)?.href?.trim() || "#";
      const external = href.startsWith("http");
      return (
        <a
          href={href}
          className="text-[#006fff] underline underline-offset-2 hover:opacity-90"
          rel={external ? "noopener noreferrer" : undefined}
          target={external ? "_blank" : undefined}
        >
          {children}
        </a>
      );
    },
  },
  types: {
    videoEmbed: ({ value }) => renderVideoBlock(value as VideoBlock, 0),
    table: ({ value }) => renderTableBlock(value as TableBlock, 0),
    divider: ({ value }) => {
      const style = (value as DividerBlock | undefined)?.style ?? "line";
      if (style === "space") {
        return <div className="my-2 h-6 md:h-8" aria-hidden="true" />;
      }
      return <hr className="my-2 border-t border-[#E5E7EB] md:my-[16px]" />;
    },
  },
  unknownBlockStyle: ({ children }) => (
    <p className={bodyTextClass}>{children}</p>
  ),
};

function NewsContentSection({ blocks = [], content }: NewsContentSectionProps) {
  const hasContent = content && content.length > 0;
  const nodes = hasContent ? (
    <PortableText
      value={content as unknown as TypedObject | TypedObject[]}
      components={newsPortableTextComponents}
    />
  ) : (
    blocks.map((block, index) => {
      if (block.type === "divider") {
        return (
          <hr key={index} className="border-t border-[#E5E7EB] md:my-[16px]" />
        );
      }

      if (block.type === "heading") {
        return (
          <h2
            key={index}
            className="text-heading text-[28px] leading-[36px] font-medium tracking-[-0.02em] md:text-[36px] md:leading-[44px] md:tracking-[-0.03em]"
          >
            {block.text}
          </h2>
        );
      }

      if (block.type === "paragraph") {
        return (
          <p key={index}>
            {block.segments.map((seg, i) => {
              if (seg.variant === "primary") {
                return (
                  <span key={i} className="text-[--Primary]">
                    {seg.text}
                  </span>
                );
              }
              if (seg.variant === "bold") {
                return (
                  <span key={i} className="font-medium text-[--Base]">
                    {seg.text}
                  </span>
                );
              }
              return <span key={i}>{seg.text}</span>;
            })}
          </p>
        );
      }

      if (block.type === "labeled-paragraph") {
        return (
          <p key={index}>
            <span className="font-medium text-[--Base]">{block.label}</span>
            {"\n"}
            {block.text}
          </p>
        );
      }

      return null;
    })
  );
  return (
    <section id="news-content" className="relative z-0">
      <div className="px-global">
        <div className="max-w-global mx-auto border-x border-[#E5E7EB]">
          <div className="mx-auto flex w-full flex-col gap-6 px-3 pt-6 pb-[64px] md:gap-[32px] md:px-6 md:pt-0 lg:max-w-[744px] lg:px-12">
            <hr className="hidden border-t border-[#E5E7EB] md:block" />
            {nodes}
          </div>
        </div>
      </div>
    </section>
  );
}

export default NewsContentSection;

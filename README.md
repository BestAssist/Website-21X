This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:17

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Rive animations

Rive files live under `public/rive/` and are requested as site-relative paths (for example `/rive/home/new/8.riv`). Sanity does not upload these files today. Studio stores a string path in `riveSrc.src`, and the page plays that file if it exists in this repo.

### Use Cases industry selector

The Use Cases (and Home use-cases) selector is one shared `.riv` plus a per-tab number:

| Sanity field | Where | What it does |
|---|---|---|
| `industrySelector.riveSrc.src` | Use Cases page singleton | Which file to load. Must be an exact public path, e.g. `/rive/home/new/8.riv`. |
| `industries[].riveState` | Each industry row | Value written to the Rive state-machine input `Number 1`. |

Empty or unknown `riveSrc.src` falls back to `/rive/home/new/6.riv` (the original 7-tab file). `riveState` is not a filename: setting it to `8` does not load `8.riv`.

`Number 1` only changes the graphic when that value is wired as a transition in the `.riv`. Unused values keep the last valid state. Confirm mappings in the Rive editor, not by assuming 0-based conversation order.

Current shipped files for this selector:

- `/rive/home/new/6.riv` — original matrix (Mortgage, Real Estate, Home Improvement, Sports, Agencies, White-label, Universities)
- `/rive/home/new/8.riv` — later export that includes Solvane Aviation art; only use it if `Number 1` actually selects that timeline
- `/rive/home/new/9.riv` — private aviation use-cases export; confirm its `Number 1` transitions in the Rive editor before setting industry states

### Resolving Sanity paths (`resolveRiveSrc`)

`lib/resolve-rive-src.ts` validates a Sanity-provided path against files that ship in `public/rive`. The Use Cases selector is the only caller today; other pages may reuse the helper later.

```ts
import { resolveRiveSrc } from "@/lib/resolve-rive-src";

const src = resolveRiveSrc(sanityValue, "/rive/home/new/6.riv");
```

Accepted values are exact public paths in `PUBLIC_RIVE_SRC` (leading slash, `.riv` suffix, no `..`, no remote URLs). Anything else — empty string, `/rive/home/new/foo.riv`, `https://…` — uses the caller fallback.

The selector is a client component, so the helper cannot `fs.existsSync` at runtime. The allowlist is the source of truth.

### Adding or replacing a `.riv`

1. Put the file under `public/rive/…` so Next can serve it.
2. Add the same public path to `PUBLIC_RIVE_SRC` in `lib/resolve-rive-src.ts`. Until that list is updated, Sanity pointing at the new file will still fall back.
3. Set Studio `riveSrc.src` to that exact path (Use Cases document, not Home, unless you intend to change Home too).
4. Set each industry `riveState` to the `Number 1` value that the file actually transitions on.
5. Wait for the 60s fetch revalidate, or hard-refresh. In DevTools → Network, confirm the request is the new file, not `/rive/home/new/6.riv`.

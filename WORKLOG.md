# Msingi work log

What was decided, when and why, each pull request, and where AI did the work. The portfolio case study is written from this log.

## 8 Dec 2026

- Set up Msingi as its own folder and repo, outside the portfolio and Bunge Hub.
- Added `docs/MSINGI_PROJECT_START.md`, which brings together the decisions made in the Bunge Hub sessions (12 to 16 Nov 2026).

## 14 Dec 2026: site shell

- Decided the Msingi site follows the layout of ui.shadcn.com: a home page, docs with a sidebar, and a page for each component. The structure is borrowed; the look will be Msingi's own.
- Set up Next.js 16, Tailwind 4 and MDX, so docs pages are written in Markdown.
- Built the shell: header, docs sidebar, light and dark mode, and a keyboard focus ring on everything.
- Added first pages from decisions already made: Introduction, Principles, Colour, Typography, Spacing, Radius, Icons, Button, Layout, Bunge Hub theme and Changelog.
- The colours and font (Geist) are neutral placeholders until Msingi core's own look is decided.
- Not done yet: a menu for phones (the sidebar is hidden on small screens), search, live component examples with code, and putting it on Vercel.

## 14 Dec 2026: Msingi comes first

- Charity set the framing: Msingi is the foundation and came first. Bunge Hub is a product built on it, with its own theme. Msingi was never made for Bunge Hub alone, the same way Material UI was not made only for Google.
- Removed every line that said components "came from" Bunge Hub or that Msingi started with a Bunge Hub audit. Dropped the "Msingi v0" label for Bunge Hub.
- Msingi core has no colour: black, white and greys. A light purple is used only for showing things on the docs site (the sidebar highlight, a badge and the focus ring). All purple pairs pass WCAG AA (4.8:1 to 9.5:1).

## 14 Dec 2026: live Button page

- Wrote the Msingi Button as plain React in `src/msingi/button.js`, with no framework imports, so the same file works in Next.js, React Router or any React app. Links use `buttonClasses()` on the framework's own Link.
- Built the docs pieces every component page will reuse: a Preview / Code switch with a copy button, the full source file read straight from `src/msingi`, and a props table.
- The Button page now has: a live preview, installation (copy the file), usage, variants, sizes, states you can hover, press and Tab to, disabled, full width, as a link, props, accessibility, and do and don't. This page is the template for every other component.

## 14 Dec 2026: Chip page and roadmap

- Added `ROADMAP.md`: the order we work in, so the next step is always clear.
- Wrote Chip as plain React (`chip.js`) and ChipGroup in its own file (`chip-group.js`), because only the group needs state. That keeps Chip usable anywhere, including server-rendered pages.
- The Chip page has: static, interactive and selected chips, a working filter demo with `aria-pressed`, a chip group with "+N more", long labels, as a link, props, accessibility, and do and don't.

## 14 Dec 2026: going public early

- Decided to put the site live now and add pages one at a time, instead of waiting for all 15 steps.
- Created the public repo github.com/charitywachiraux-hub/msingi and pushed `main`.
- Vercel: the first import was never finished (GitHub showed no deployments). Charity then made a separate `msingi` project in her Vercel account, next to `portfolio`, and imported the repo.
- Live at https://msingi-rho.vercel.app. Every push to `main` now updates it.

## 14 Dec 2026: TypeScript

- A developer friend recommended TypeScript over JavaScript. Charity agreed to switch now, while there were only 17 files, before adding more components.
- Why it fits a design system: each component states exactly what it accepts, so a wrong prop (like `variant="primary"`) is underlined in the editor before anything breaks, and the editor suggests the right options. Most React design systems, shadcn/ui among them, are written in TypeScript.
- Renamed every file to `.ts` or `.tsx`, added `tsconfig.json` with strict checking and moved `next.config` to TypeScript. Stayed on TypeScript 6, the version the linting tools already support.
- Msingi components now export their types (`ButtonProps`, `ButtonVariant`, `ChipProps`, `ChipGroupProps`). ChipGroup takes plain labels, or any items when you pass `renderChip`.
- The docs pages now show and copy the `.tsx` files, and the Chip props tables use the real type names.
- Checked: type check, lint and production build all pass; the Button and Chip pages work, including the filter chips and "+N more".
- Open question: offer a plain JavaScript copy of each component for people not using TypeScript.

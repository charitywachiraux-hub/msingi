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

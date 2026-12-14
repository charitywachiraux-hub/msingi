# Msingi Design System: everything we know so far

> For starting Msingi as its own project. This brings together what was decided in the Bunge Hub sessions and in the portfolio planning, as of 8 Dec 2026. Anything under "Still open" is not decided yet. Anything marked **(proposed)** was suggested by Claude and still needs your OK.

## 1. The name

- **Msingi** means "foundation" in Swahili. It's your name for your design system, and it stays.
- Msingi is its own project, separate from Bunge Hub and from anyone else's work. Building it is Linear PF-6.

## 2. What it is

- Your own design system that isn't tied to any brand. It's a standalone, public portfolio project.
- It's **documentation to read**, with sections modelled on ui.shadcn.com/docs.
- It's **not** a package for others to install. That means no CLI, no registry and no npm package.
- **Your thesis:** AI can replace the loop of handing work from Figma to Storybook. A designer can ship real components and tokens straight into a product through pull requests.

## 3. How it's built: two layers

1. **Msingi core:** tokens, components and rules, with no brand.
2. **Product themes:** each product keeps its own colours and fonts but uses Msingi's components and rules.

**Msingi came first. Bunge Hub is a product built on it** (github.com/mwananchi-tech/bunge-hub, live at https://bunge-hub.mwananchi.tech). Bunge Hub took Msingi's components and rules and added its own theme: colours and fonts. Msingi was never made for Bunge Hub alone, the same way Material UI was not made only for Google.

## 4. Working across tech stacks (proposed 13 Nov 2026, not final)

1. Tokens as CSS variables, usable anywhere.
2. CSS classes for plain HTML and JS.
3. One React component set for Next.js and React Router.

Bunge Hub (React Router) and a Msingi docs site (Next.js) would prove it works in both. **(proposed)**

## 5. Principles (decided)

- **A foundation, not a brand.** Msingi core has no colour. Black, white and greys, with a light purple only for showing things on the docs site. Colour comes from each product's theme.
- **Solid colours over transparency.** State colours are solid, pre-mixed with `color-mix()`, for example the accent at 8% on the page background. Transparency is only for scrims and overlays. (This was recommended, but your final yes isn't written down. See "Still open".)
- **Accessibility first.**
  - Every text and background pair is checked against WCAG.
  - Every interactive element gets a visible keyboard focus ring.

## 6. Ideas carried over from earlier work

These ideas come from a design system you built at a previous employer, and you have permission to use them. **Never name that system or that employer, and never copy its content.**

- Colour families: main, light, dark and contrast.
- State layers: hover 4%, selected 8%, focus 12%, focus-visible 30%, outlined border 50%.
- Buttons defined as variant × colour × size × state.
- An 8px spacing grid.
- Named type styles.
- Accessibility rules.

## 7. Foundations

- **Spacing:** the 8px grid, with 4px for tight spots. An icon sits 8px from its label.
- **Radius:** one control radius of 4px for buttons, inputs and tiles. Pills are fully rounded.
- **Colour roles (tokens):** accent-contrast, hover, pressed, subtle, subtle-pressed, focus and secondary.
- **Contrast fixes in the Bunge Hub theme (good "before and after" material):**
  - White on the dark-mode accent was 3.1:1, so it now uses dark text at 6.0:1.
  - Gold text was 2.3:1, so it now uses a darker gold.

## 8. Layout rules (yours, from the Bunge Hub home page)

- One section per row.
- Space between sections instead of divider lines.
- Full-width alignment.
- Group things by proximity.
- Clickable tiles have a quiet "View" that turns red with a sliding → on hover.
- No duplicate controls.

## 9. Components so far (Bunge Hub uses these with its own theme)

- `Button` / `ButtonLink`: filled, outlined and text. Sizes sm (28px) and md (32px). States: hover, pressed, focus and disabled.
- The colour role tokens listed above.
- Page frame: a shared content width, so the header and pages line up.
- `PreviewChips`: labelled rows of chips.
- `NoVideoThumbnail`: a branded empty state for media.

## 10. Icons (decided 16 Nov 2026)

- Msingi uses **Untitled UI Icons (free)** through the official React package `@untitledui/icons`.
- **Licence:** using it in projects is fine. Redistributing it, re-hosting it or building an icon library from it is not allowed. So each project installs the package itself, Msingi credits and links it, and the SVGs are never copied into Msingi's own set.
- Your older icons from a previous job are set aside. Don't show them.
- **Check this:** Linear PF-7 (Backlog) says "turn the Figma icon set into the design system's icons". That doesn't match the 16 Nov decision above. Decide which one stands.

## 11. Still open (only you can decide)

1. **Where the docs live:** its own site and repo, with the portfolio page as a case study about it? (The new project you're starting suggests yes.)
2. **Is the three-layer, cross-stack plan final?**
3. **Solid or transparent state colours:** solid was recommended. Say yes or no.
4. **Icons:** Untitled UI (16 Nov) or your Figma icon set (PF-7)?
5. **Your role and time frame** for the case study.
6. **What goes in v1 of the docs:** foundations, components, patterns, the handoff story, Bunge Hub as a product theme.

## 12. Suggested setup for the new project (proposed)

- **Repo:** its own GitHub repo, for example `msingi`.
- **Stack:** Next.js docs site, with the three layers from section 4 as folders, for example `tokens/`, `css/` and `react/`.
- **Docs sections (shadcn style):** Introduction, Principles, Foundations (colour, type, spacing, radius, icons), Components (one page per component, with live examples, states and do/don't), Patterns (the layout rules), Themes (Bunge Hub as one product theme), Changelog.
- **Branch names** follow Linear: for example `pf-6-design-system`.
- **No AI co-author lines** in commits or PRs.
- **Keep a work log** (`WORKLOG.md`): what you decided and why, each PR, and where AI did the work. That log becomes the case study's "how it was made" section.

## 13. Then the case study (later, in the portfolio)

The project lives at `~/Projects/msingi`. The portfolio's Msingi session reads the code, the docs and the work log to write the case study.

The case study follows your Onafriq design system page (`/projects/onafriq/design-system`): a facts strip (Company · My role · What I owned · Timeframe) and numbered sections 01 to 10, in Msingi's own look rather than Onafriq's. A first idea for the sections, to change as you like:

1. Why a system with no brand of its own
2. Two layers: core and themes
3. Principles
4. Foundations
5. Components
6. Patterns (layout rules)
7. Handoff: AI and pull requests instead of Figma to Storybook
8. Theming: how a product like Bunge Hub adds its colours, with the contrast fixes
9. In use: Bunge Hub, a product built on Msingi, linking to the Bunge Hub case study
10. Impact and what's next

Portfolio files for the case study: page `src/app/projects/msingi/`, components `src/components/msingi/`, images `public/projects/msingi/`, and the hidden card in `src/data/projects.js`.

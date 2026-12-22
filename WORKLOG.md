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
- Merged to `main` and pushed; the live site updated in about 20 seconds.

## 14 Dec 2026: web first

- Charity decided the docs site is web first, not mobile first: people build interfaces on bigger screens, so that is where the docs are mostly read.
- The phone menu (step 5) moves later, to just before linking the site from the portfolio. On phones the goal is only to show the pages respond and can be moved between.
- This is about the docs site only. The components themselves stay responsive and touch friendly, because products built on Msingi, like Bunge Hub, are used on phones.

## 14 Dec 2026: Pagination page

- Wrote Pagination as plain React (`pagination.tsx`), built on the Msingi Button. Bunge Hub's own pagination showed what a real product needs: page links with `?page=`, and lists that only know whether there is a next page.
- Framework free, like Button and Chip: `getHref` makes each page a link, `renderLink` lets a product use its framework's Link (Next.js or React Router), and `onPageChange` makes the pages buttons for lists with no address per page.
- Changes from Bunge Hub's version, decided for Msingi:
  - Always seven slots (first, last, current, one on each side, and "…" for gaps), so it stays steady while you click. "…" never hides just one page.
  - Previous and Next stay in place, turned off, on the first and last page, instead of disappearing, so the layout and keyboard focus don't jump.
  - Words with the arrows ("← Previous", "Next →"), and every control has a name for screen readers ("Page 5", "Previous page").
  - On phones the numbers fold into "Page 5 of 12" with arrow buttons, which shows the components are responsive even though the docs are web first.
- Checked: the page-number logic in all 820 cases up to 40 pages; clicking through the live demos; the phone layout at 375px; type check, lint and build.

## 14 Dec 2026: Tooltip page

- Wrote `tooltip.tsx` with two components. **Tooltip** names an icon-only button in a few words. **InfoTip** is a small "?" button for a sentence or two, based on Bunge Hub's `InfoTooltip`, which explains numbers on member pages.
- Why two: a hover tooltip can't be reached on a phone, so it may only repeat something already there (the button's `aria-label`). InfoTip opens on tap too, so it can carry a real explanation.
- Behaviour, decided for Msingi:
  - Hover waits 400ms so tooltips don't flash; once one is open, the next opens at once, so moving along a toolbar is quick.
  - Keyboard focus shows it straight away; a mouse click doesn't leave it stuck open.
  - Follows WCAG 1.4.13: you can move the pointer onto it, Escape closes it, and it never hides on a timer. A click or tap keeps an InfoTip open until you click elsewhere.
  - Above by default; flips below when there isn't room, and shifts sideways to stay in the window. Only top and bottom, to keep it simple.
  - Dark on light, and light on dark, using the foreground and background tokens, so it needs no new colour.
- Changes from Bunge Hub's version: keyboard and screen reader support (`role="tooltip"`, `aria-describedby`, a real button with a name), Escape to close, flipping, and colours from tokens instead of fixed hex values.
- Found while testing: Button has no icon-only size, so the demo squares it up with `w-8 px-0!`. Worth adding an icon size to Button.
- Checked: hover delay, instant switching, Tab and Escape, mouse click, touch ignored, InfoTip tap and outside click at 375px, flipping near the top edge; type check, lint and build (19 pages).

## 15 Dec 2026: examples match what they describe

- Charity noticed the Tooltip page looked like a page of buttons: the tooltips only appeared on hover, so the thing being described wasn't visible.
- Rule from now on: every example shows the component its section is about, and the code next to it matches the preview exactly.
- Added an `open` prop to Tooltip and InfoTip. The look examples keep their tooltip showing with `open`; the Timing example and the second InfoTip example work as they would in a product.
- Added `iconOnly` to Button (square, 32px or 28px), with its own section on the Button page. It replaces the `w-8 px-0!` workaround, so the Tooltip code is honest.
- Fixed: a tooltip that is showing now measures its position again when the page scrolls or resizes. Before, "Shows below" showed above, because it was measured while still off-screen.
- Checked all four component pages. Button and Chip already matched. Pagination's first example showed links in its code but used buttons, so its code now says `onPageChange`.

## 15 Dec 2026: Toggle group page

- Wrote `toggle-group.tsx`: a row of options where exactly one is on, like "All · National Assembly · Senate". Based on the filter pills in Bunge Hub's `PageToolbar`. Bunge Hub's pages no longer pass any pill groups (their filters moved into the filter panel), so this is the reusable version for when a product needs a quick one-of-a-few choice.
- Same shape as Pagination: `getHref` makes each option a link (`?house=senate`) so the filtered list can be shared and the back button undoes a choice; `renderLink` uses the framework's Link; `onValueChange` makes the options buttons.
- Looks like the Msingi Button: the option that is on is filled, the others outlined. That keeps it visibly different from Chips, which are fully rounded and can have several on at once. The page has a side-by-side example of the two.
- Accessibility: a named group; `aria-pressed` on buttons, `aria-current` on links. Kept plain Tab between options rather than arrow keys, to stay simple.
- Wraps onto a new line when there isn't room. The page says to use a select menu if it wraps onto three lines.
- Every example's code matches its preview, following yesterday's rule.
- Checked: picking turns the others off, re-picking keeps it on, chips toggle on their own, the narrow example wraps, no overflow at 375px, no console errors; type check, lint and build (20 pages).

## 15 Dec 2026: Empty state page

- Wrote `empty-state.tsx`: a title, an optional description, icon and action, in two sizes (sm for tabs, panels and menus; md for a whole page or list).
- Bunge Hub has the same plain grey line in eight places ("No bills found.", "No members found.", "No results for …", a local `Empty` helper on the member page). None says why the list is empty or offers a way back. The page splits empty into three kinds, each with its own wording: nothing yet, filtered to nothing, no search results.
- `role="status"`, so when a filter or search empties a list, screen readers read the message without moving focus. The icon is hidden from screen readers; the title is a paragraph, not a heading, so it doesn't clutter the page outline.
- The filter example's "Show all bills" button disappears when pressed, which would leave keyboard focus nowhere. The example moves focus to the "All" option, and the page tells people to do the same.
- The examples say "items" (`No items match "Otieno"`, `No items marked "Published"`, `No saved items yet`) rather than bills or members, so the component reads as general-purpose and not tied to Bunge Hub. The page tells people to swap in the real name of the thing in their own product. Charity asked for this after the first draft.
- The page also covers how to write the words, and says not to use an empty state while loading or for errors.
- Checked: the filter and search examples switch between the list and the empty state; Show all bills returns focus to "All"; icons are hidden from screen readers and sized 24px (md) and 16px (sm); no overflow at 375px; type check, lint and build (21 pages).

## 15 Dec 2026: Avatar page

- Wrote `avatar.tsx`, based on Bunge Hub's `MemberAvatar` (photo, or one letter when the photo fails). Msingi's version:
  - Two initials (first and last word) instead of one letter, so people are easier to tell apart.
  - Fixed sizes: sm 24px, md 32px, lg 48px. Bunge Hub set the size by hand at each use (32, 36 and 44px).
  - `shape="square"` for teams and organisations.
  - `decorative` for when the name is written next to it, so screen readers don't say the name twice. Bunge Hub always read it, which doubled the name in every list.
  - Catches a photo that fails before the page is interactive (when `onError` has nothing listening yet), by checking the image when it is attached.
  - Initials on the muted grey with no colour per person, keeping the core neutral. Contrast is 7.0:1 in light mode and 6.9:1 in dark.
- Plain `<img>`, not Next's Image, because Msingi components don't import a framework. The lint warning is switched off on that line with the reason.
- The demo photos are three simple drawn portraits in `public/demo/`, not real people. Names are general, not Bunge Hub's.
- Checked: photos load; a missing photo falls back to initials; one-word names give one letter; sizes measure 24/32/48px; square is 4px radius; decorative avatars have empty alt or are hidden; light and dark mode; type check, lint and build (22 pages).

## 15 Dec 2026: ⌘K search

- Search opens from the header button, ⌘K (Ctrl K off Apple devices), or "/" when you aren't typing in a field. It finds pages, sections, and words inside sections, with a short snippet for text matches. Titles that start with what you typed come first.
- The index is built from the docs pages themselves (`src/lib/search-index.ts`): every page in the sidebar, split at its "## " headings, with code, imports and tags stripped and props tables kept. It is served as `/search-index.json`, which Cache Components builds once as a static file (about 30 KB). The browser fetches it the first time search opens, or when you point at the button, so pages don't carry it.
- Section headings now get an id from their text (`src/lib/slug.ts`, used in `mdx-components.tsx`), so results can link to `#timing` and so on. This also brought back the Tooltip page's link to its Timing section, which had been plain text because headings had no anchors.
- Compared with Bunge Hub's `CommandPalette`: uses the browser's own modal dialog (focus stays inside, the page behind can't be reached, Escape closes, and focus returns to the button), the combobox and listbox pattern with `aria-activedescendant`, and a spoken result count. Bunge Hub's palette had none of these.
- After jumping to a section, keyboard focus moves to that heading. It waits for the new page's address first, because many pages share a section name like "Accessibility".
- No results uses the Msingi Empty state.
- Phone: the button shrinks to an icon, the header gaps tighten so nothing spills over at 375px, and the dialog fills the width.
- Checked: ⌘K and / open it with the search box focused; "focus" finds 12 sections; arrow keys wrap; Enter goes to the section and focuses its heading (tested from a page with its own "Accessibility"); Escape and a click outside close it and focus returns to the button; no overflow at 375px; light and dark; type check, lint and build (23 pages, the index static).

## 16 Dec 2026: Foundations made visual

- Colour: rewritten. The old page listed roles that don't exist in the code (subtle, secondary). The swatches are now read straight from `globals.css` (`src/lib/tokens.ts`), in light and dark, so the page can't drift from the site. Grouped as Core (greys), Actions, States and Showing (the purple).
- Kept the purple, in the role decided on 14 Dec: not part of any component's normal look, only for showing things (the focus ring, the current page in the sidebar, the home page label). The page says so in its own group.
- Contrast checks for six text-on-background pairs, worked out from the real values in both modes. All pass: the lowest is 6.6:1 for text (purple text on a highlight, light) and 4.8:1 for the focus ring (needs 3:1).
- Typography: nine named styles drawn with the classes the site really uses, with size, line height and weight. Checked that each label matches what the browser draws.
- Spacing: the 8px scale (with 4px and 12px for tight spots) as bars, each with its Tailwind class and where it's used. Kept the home page's "8px grid" wording. Replaced "sections are separated by space, not divider lines", which wasn't true (section headings have a line under them), with rules of thumb that are.
- Radius: square, 4px control and fully round, as tiles, then the real Button, Chip and Avatar side by side.
- Sample text is general ("Msingi means foundation"), not Bunge Hub's.
- Checked: swatches and mixed state colours resolve correctly in both modes; type specs match computed styles; spacing bars measure 4 to 48px; no overflow at 375px on all four pages; type check, lint and build (23 pages).

## 16 Dec 2026: Msingi's own icons

- Decision (Charity, 16 Dec): Msingi uses her own Figma icon set, made at a previous job; her old employer cleared her to publish it. Untitled UI Icons cover anything missing. This settles the open question between the 16 Nov decision (Untitled UI only) and Linear PF-7.
- Source: Figma file "Daily-ui", frame "Icons" (node 520:104). That frame holds 81 icons named "Light-BG/…" on a 20px grid (hers) and about 1,170 Untitled UI icons at 24px (left out: Msingi links to Untitled UI and doesn't copy its icons).
- Converted all 81 to React in `src/msingi/icons.tsx`, with a script: each icon moved back onto its own 20px grid from the frame export, Figma layer names removed, colours (#242729, #25262A and the red #D90C34) swapped for the text colour. Seven clip paths were only the icon's own box, so dropped. Three "Office" icons drew their outline inside the shape with a mask; replaced with a plain 1.5px outline like the rest.
- Names are the Figma names plus "Icon". Repeated names get a 2 (Compliance, Activity, Edit, Cancel, Chat, Send). Some Figma names don't match their drawing: the second "Edit" is a small down arrow, the second "Activity" a compass, "Error" a filled dot, "Red info" an info circle. Left as in Figma for Charity to rename there.
- Line weights vary a little (most 1.5px, a few about 1.67px), as drawn. Not changed.
- Hidden from screen readers unless given a `title`; 20px by default, 16px in small buttons.
- Icons page rewritten: all 81 with names, using them in buttons, and how to add Untitled UI (`@untitledui/icons`, set `size={20}`).
- Replaced the hand-drawn demo icons across the docs (Button, Tooltip, Empty state, search box) with hers, and deleted the demo file.
- Fixed before release: the Icons page gave four repeated names the same React key (warnings in the dev overlay). They now show as "Compliance 2", "Activity 2", "Edit 2", "Cancel 2", matching their code names.
- Checked: all 81 draw inside their 20px box; icons follow the text colour, including on a filled button; sizes on the Button, Tooltip and Empty state pages; type check, lint and build (23 pages).

## 21 Dec 2026: History cleaned; components 1 to 4

- Charity asked for every AI co-author line to go. Rewrote all 17 commit messages on `main` without them (files unchanged), force-pushed, and checked GitHub: no co-author lines, and she is the only contributor. Deleted the old local branches. From now on, no AI attribution in commits or PRs.
- Made `docs/COMPONENTS.md`: the components built, and 25 still to build, ranked from fewest issues to most, so work can be picked by number.
- Built 1 to 4, the four that already worked on the docs site, as general Msingi components with their own pages. The site now uses them:
  - **Theme toggle** (`theme-toggle.tsx` + `theme-script.ts`): a toggle button named "Dark mode" with `aria-pressed`, instead of the old fixed "Switch between light and dark mode" label. Every toggle on a page stays in step by watching the class on `<html>`. The no-flash script is its own file because a server layout can't read a plain string exported from a "use client" file.
  - **Tabs** (`tabs.tsx`): the WAI-ARIA tabs pattern, now with arrow keys, Home and End, and one Tab stop (the old Preview / Code switch had none of these). The open tab is underlined in the text colour, not the purple, because purple is only for showing things on the docs site. The Preview / Code box on every page is built on it.
  - **Search** (`search-dialog.tsx`): SearchButton and SearchDialog. The dialog draws the box, list, keyboard and empty state; the product passes the results and what happens on a choice. The docs search now keeps only its own index, scoring and jump-to-heading.
  - **Sidebar nav** (`sidebar-nav.tsx`): SidebarNav for wide screens, SidebarMenu for phones: a Menu button opening a panel from the left (a native modal dialog, so focus stays inside and returns to the button). Closes on a link, Esc, a backdrop tap or a page change. This is roadmap step 5, the phone menu.
- The source viewer now shows `.ts` files too, for `theme-script.ts`.
- Replaced the starter Next.js tab icon with a Msingi "m" mark (src/app/icon.svg) that flips for dark mode. The "N" badge in the corner of the local site is Next.js's own developer tool; it only shows while running locally, never on the live site.

## 21 Dec 2026: Components 5 to 7

- **Text link** (`text-link.tsx`): "Link" became "Text link", so it doesn't clash with the Link every framework already has. Two looks: default (underlined, text colour) for links in sentences, quiet (grey, underline on hover) only for links standing alone. Addresses starting http(s) open in a new tab with Charity's External link icon and "(opens in a new tab)" for screen readers; the icon is glued to the last word so it never wraps alone. The docs site's own links now use it, so links to other sites on the docs now open in a new tab.
- **Breadcrumbs** (`breadcrumbs.tsx`): an ordered list in a "Breadcrumb" nav, the current page as plain text with `aria-current`. The arrows sit inside each step so screen readers count steps, not arrows. On phones it collapses to one back link ("← Components", read as "Back to Components"), as many design systems do, with `collapse={false}` to turn that off.
- **Skeleton** (`skeleton.tsx`): Skeleton (line, circle, block), SkeletonText, and Loading, which wraps them as a busy status with one spoken label. Still shapes for people who ask for reduced motion. The page says when to use it: nothing under a second, a skeleton for one to ten, a progress bar beyond.

## 21 Dec 2026: Components 13 to 19, the form fields

- **Colours:** Charity chose clear red and amber. Error `#b91c1c` (dark mode `#f87171`), warning `#b45309` (dark `#fbbf24`); all pass 4.5:1 for text. Plus `error-subtle` and `warning-subtle` (8% mixed into the page, for Alert backgrounds) and `control-border` (`#82828b`, dark `#6b6b73`), because the normal border is too faint for a field people must find (WCAG 1.4.11 asks 3:1). The Colour page shows them all with contrast checks.
- **Field** (`field.tsx`): the label, help and error every field shares, and `controlClasses` for the box. Field hands the control its id, `aria-describedby` and `aria-invalid`, so nothing is tied together by hand. Errors have an icon as well as colour. Text is 16px on phones so iPhones don't zoom in.
- **Text input and Textarea** (`text-input.tsx`): the docs show checking on leaving the field, clearing as soon as it's fixed, and focusing the first problem on send.
- **Checkbox, Radio group, Switch:** Checkbox and Radio are the browser's own, drawn over, so keyboard and screen readers work as usual. Switch is a button with the switch role, for settings that apply at once. Groups are fieldsets with a legend.
- **Select:** the browser's own select, styled closed. The open list stays the browser's, which phones and screen readers already get right.
- **Alert:** info, warning, error. Errors are announced at once (`role="alert"`), the others politely.

## 21 Dec 2026: The Anatomy rule

Charity's rule, agreed in conversation: every component names its parts the way Figma component properties do, and that is the contract between design and code.

- **The rule** lives on /docs/components: page order (design first, code last), the Anatomy section (live picture, parts table, Not included, Changing it), the shared part names and prop names. Added to her list: Error message, Indicator, Action, Media; plus States, Content, On phones, Keyboard, Figma, Status and Related on every page.
- **How the picture works:** each component puts `data-part` on its parts in the HTML. The docs' Anatomy block finds them and numbers them on the live component, so the picture can't drift from the code.
- **`hint` renamed to `helperText`** in all the form fields before they go live.
- **Button:** new `iconStart` and `iconEnd`; icons are sized by the button (16px sm, 20px md), so callers don't pass sizes. Labels never wrap; cut off with "…".
- **Chip:** new `iconStart` (14px).
- **Every other component** now follows it too: the form fields, Alert, Text link, Breadcrumbs, Skeleton, Avatar, Empty state, Pagination, Toggle group, Tooltip, Tabs, Search, Sidebar nav and Theme toggle. Each .tsx lists its parts at the top.
- **New part names:** Placeholder (Skeleton), Heading (Sidebar nav sections), Panel (Tabs).
- **Search:** `emptyHint` renamed to `emptyHelperText`.
- **The picture's numbers:** each part can say where its number goes (above, below, left, right), and numbers on one side line up in a column, so they never sit on another part. On phones the picture is enlarged less (1.25× not 2×), so it fits.
- **"On phones" is now "Responsiveness"** on every page (Charity: devices keep changing, so describe space, not phones). Lines are Narrow (under 640px), Medium (640–1024px), Wide, Touch, and Folds and edges, and each page lists only the ones that apply. The rule lives on Principles. Folds and safe areas get built with Dialog, Toast and the page layouts; nothing built so far reaches the screen edge except the phone menu.
- **Previews show the result up front** (Charity: people won't know to click). Alert starts with the error showing, Checkbox with its error, Button shows every state held still, and Search and the phone Menu each get a still picture of what opens. Rule from now on: nothing in a preview hides behind a click or hover.
- **Principles** no longer repeats the Introduction and Themes ("no brand of its own" is said there). It now holds the rules nothing else explains: solid colours, accessibility, and respond to space, not devices.
- **Wording:** Toggle group and Tooltip examples used Bunge Hub words (Houses, members, sittings). Now general: All, Active, Archived; "On-time rate".
- **Landing pages** for Foundations, Components, Patterns, Themes, kept short (Charity: no long text nobody reads). Each sidebar group starts with Overview.

## 21 Dec 2026: Vue and Svelte, batch 1

Charity's decision: components come in React, Vue and Svelte (not Angular: heavier; no shared colour JSON: not needed). Colours and themes were already plain CSS, so only components are rebuilt.

- **Batch 1 in Vue 3 and Svelte 5:** Button, Chip and ChipGroup, Text link, Skeleton (with SkeletonText and Loading), Avatar, Alert, Breadcrumbs, Empty state. Files in `src/msingi/vue/` and `src/msingi/svelte/`, same classes and same `data-part` names as React.
- **Icons:** `scripts/build-icon-paths.mjs` turns `icons.tsx` into `src/msingi/icon-paths.ts` (all 81 drawings), shared by `Icon.vue` and `Icon.svelte`. Run it after changing icons. Vue and Svelte use `<Icon name="log-out" />`.
- **How each framework does things:** React's `iconStart`/`action`/`icon` props are slots in Vue (`#iconStart`) and snippets in Svelte. React's `renderLink` is `as` in Vue (RouterLink or NuxtLink, given `to`); Svelte uses a plain `<a>`, which SvelteKit already handles. `className` is `class`.
- **The check:** `playground/` (not deployed) renders every component in all three and compares the HTML: 41 cases, all the same. It caught Svelte dropping the space in "Back to Reports" and "(opens in a new tab)", fixed. It also has a side-by-side page (`npm --prefix playground run dev`, port 3102) and type checks (`npm --prefix playground run check`). Run both before pushing a Vue or Svelte change.
- **Docs:** a React / Vue / Svelte picker on Installation; Installation, Usage and Props switch with it, and the choice holds on every page. Previews stay React, since all three draw the same thing. The Icons page has the picker too.
- **Code samples keep their indentation:** MDX was removing up to two spaces from each line of every code sample on the site (React ones too, live). `mdx/remark-keep-code-indent.mjs` puts them back from the page source.
- **Next:** batch 2 (Text input, Select, Checkbox, Radio, Switch), then batch 3 (Tabs, Toggle group, Pagination, Tooltip, Theme toggle, Sidebar nav, Search).

## 22 Dec 2026: Stepper

Brought in from Bunge Hub's Stepper and made general, with an order (Ordered, Packed, Shipped, Delivered) as the example.

- **No colours of its own.** Charity's decision: each project's colours differ, so the Stepper adds no colour tokens. It uses core's black and greys, and the page has rules for colouring steps ("Colouring the steps") instead of set colours. The contrast rule stays in one place, on the Colour page.
- **All its colours sit in one list** (`colours`) near the top of each file, so a project changes them there in its copy. Bunge Hub does this with its gold and green.
- **Names made general:** Bunge Hub's `date` is `helperText`, `icons` is `indicators`, `label` is `aria-label`.
- **`tone` widened:** a message is info, warning or error; a process is progress, success or stopped.
- **Small fixes on the way:** the vertical line now sits exactly under the middle of the tick, and a long label wraps instead of running off a narrow screen.
- **React, Vue and Svelte together,** the first component built in all three from the start. Seven new comparison cases, 48 in all.

## 22 Dec 2026: The inbox

A quicker way to bring components in from other projects, using the Stepper brief as the model. A project fills in `docs/inbox/TEMPLATE.md` and leaves it in `docs/inbox/`; Msingi picks it up, builds it and moves the brief to `done/`. Briefs stay out of git, because the repo is public and a brief can name private files.

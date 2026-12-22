# Msingi components: what's built and what's left

Last updated 22 Dec 2026, after the Stepper. Pick by number, for example "do 1 to 5".

## The Anatomy rule (21 Dec 2026)

Every component page follows the order and Anatomy section on /docs/components. **All 20 built components are done** (21 Dec 2026). Every new one follows it from the start. Search's `emptyHint` is now `emptyHelperText`. "On phones" is now **Responsiveness** (Narrow, Medium, Wide, Touch, Folds and edges; only the lines that apply). Still to do: components respond to the screen's width today; moving them to respond to the space they're given (container queries) is a later change.

## Built (23)

- Avatar, Chip, Empty state, Pagination, Toggle group, Tooltip and InfoTip: no known issues from the checks done when each was built.
- Theme toggle, Tabs, Search, Sidebar nav (with the phone menu), Text link, Breadcrumbs, Skeleton: built 21 Dec 2026, from 1 to 7 below.
- Alert, Text input, Textarea, Checkbox, Radio group, Switch, Select (and Field, which they share): built 21 Dec 2026, from 13 to 19 below, after Charity chose clear red and amber for errors and warnings.
- Stepper: built 22 Dec 2026 in React, Vue and Svelte, from Bunge Hub's Stepper. In core colours, the progress and success tones differ only by the X or tick, so with `indicators` off they look the same until a project adds its own colours.
- Button: no loading state, and no ready-made link version (links can only borrow its look through `buttonClasses`).
- All of them: not yet seen in the Bunge Hub theme.

## Left to build, fewest issues first

**Done**

1. ~~Theme toggle~~ (21 Dec 2026)
2. ~~Tabs~~ (21 Dec 2026)
3. ~~Search~~ (21 Dec 2026)
4. ~~Sidebar nav, with the phone menu~~ (21 Dec 2026)
5. ~~Link~~, called Text link (21 Dec 2026)
6. ~~Breadcrumbs~~ (21 Dec 2026)
7. ~~Skeleton~~ (21 Dec 2026)

**From Bunge Hub, need making general**

8. Badge: from Bunge Hub's ModelBadge. Needs neutral colours and wording.
9. Progress bar: from Bunge Hub's NavigationProgress. Tied to React Router; Msingi has to stay framework-free.
10. Media placeholder: from Bunge Hub's NoVideoThumbnail. Branded; may fold into Empty state.
11. Card / tile: your "quiet View with a sliding →" rule from Bunge Hub's home page.
12. Prose (long text): from Bunge Hub's MarkdownContent. Waits on your font decision.

**Form fields (colours decided 21 Dec 2026: red #b91c1c and amber #b45309)**

13. ~~Alert~~ (21 Dec 2026)
14. ~~Text input~~ (21 Dec 2026)
15. ~~Textarea~~, on the Text input page (21 Dec 2026)
16. ~~Checkbox~~ (21 Dec 2026)
17. ~~Radio~~, called Radio group (21 Dec 2026)
18. ~~Switch~~ (21 Dec 2026)
19. ~~Select~~ (21 Dec 2026)

13 to 19 shared one issue, error and warning states; they were built together on one shared Field, so 21 and 22 can now use them.

**Most work**

20. Toast: needs error colours, screen reader announcements and timing rules.
21. Page toolbar: from Bunge Hub. Needs 14 to 19 first.
22. Filter panel: from Bunge Hub. Needs 14 to 19 first.
23. Dropdown menu: strict keyboard rules (arrows, typing to jump, Escape).
24. Dialog: focus has to stay inside, a scrim (the one place transparency is allowed), and returning focus on close.
25. Table: sorting, empty and loading rows, and a phone layout.

**Vue and Svelte (decided 21 Dec 2026: React, Vue and Svelte; not Angular)**

- Batch 1 done (21 Dec 2026): Button, Chip, ChipGroup, Text link, Skeleton, Avatar, Alert, Breadcrumbs, Empty state.
- Batch 2: Text input, Select, Checkbox, Radio, Switch.
- Batch 3: Tabs, Toggle group, Pagination, Tooltip, Theme toggle, Sidebar nav, Search.
- From then on, each new component is built in all three, checked by `playground/` before it goes live.

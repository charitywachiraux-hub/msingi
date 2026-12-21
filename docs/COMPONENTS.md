# Msingi components: what's built and what's left

Last updated 21 Dec 2026, after 1 to 4. Pick by number, for example "do 1 to 5".

## Built (12)

- Avatar, Chip, Empty state, Pagination, Toggle group, Tooltip and InfoTip: no known issues from the checks done when each was built.
- Theme toggle, Tabs, Search, Sidebar nav (with the phone menu): built 21 Dec 2026, from 1 to 4 below.
- Button: no loading state, and no ready-made link version (links can only borrow its look through `buttonClasses`).
- All of them: not yet seen in the Bunge Hub theme.

## Left to build, fewest issues first

**Done**

1. ~~Theme toggle~~ (21 Dec 2026)
2. ~~Tabs~~ (21 Dec 2026)
3. ~~Search~~ (21 Dec 2026)
4. ~~Sidebar nav, with the phone menu~~ (21 Dec 2026)

**Small and new**

5. Link: one look for text links. Small.
6. Breadcrumbs: small. Builds on Link.
7. Skeleton / loading: small. Must respect reduced motion.

**From Bunge Hub, need making general**

8. Badge: from Bunge Hub's ModelBadge. Needs neutral colours and wording.
9. Progress bar: from Bunge Hub's NavigationProgress. Tied to React Router; Msingi has to stay framework-free.
10. Media placeholder: from Bunge Hub's NoVideoThumbnail. Branded; may fold into Empty state.
11. Card / tile: your "quiet View with a sliding →" rule from Bunge Hub's home page.
12. Prose (long text): from Bunge Hub's MarkdownContent. Waits on your font decision.

**Need colours Msingi core doesn't have yet (your decision on error and warning colours)**

13. Alert / banner
14. Text input
15. Textarea
16. Checkbox
17. Radio
18. Switch
19. Select

13 to 19 share one issue: error and warning states. Once the colours are decided, 14 to 19 also share the same label, help text and error pattern, so they're best built together.

**Most work**

20. Toast: needs error colours, screen reader announcements and timing rules.
21. Page toolbar: from Bunge Hub. Needs 14 to 19 first.
22. Filter panel: from Bunge Hub. Needs 14 to 19 first.
23. Dropdown menu: strict keyboard rules (arrows, typing to jump, Escape).
24. Dialog: focus has to stay inside, a scrim (the one place transparency is allowed), and returning focus on close.
25. Table: sorting, empty and loading rows, and a phone layout.

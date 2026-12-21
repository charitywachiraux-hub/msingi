export interface NavItem {
  title: string;
  href: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

// The docs sidebar. Add a page here when you add it under src/app/docs.
export const docsNav: NavGroup[] = [
  {
    title: "Getting started",
    items: [
      { title: "Introduction", href: "/docs" },
      { title: "Principles", href: "/docs/principles" },
    ],
  },
  {
    title: "Foundations",
    items: [
      { title: "Colour", href: "/docs/foundations/colour" },
      { title: "Typography", href: "/docs/foundations/typography" },
      { title: "Spacing", href: "/docs/foundations/spacing" },
      { title: "Radius", href: "/docs/foundations/radius" },
      { title: "Icons", href: "/docs/foundations/icons" },
    ],
  },
  {
    title: "Components",
    items: [
      { title: "Avatar", href: "/docs/components/avatar" },
      { title: "Breadcrumbs", href: "/docs/components/breadcrumbs" },
      { title: "Button", href: "/docs/components/button" },
      { title: "Chip", href: "/docs/components/chip" },
      { title: "Empty state", href: "/docs/components/empty-state" },
      { title: "Pagination", href: "/docs/components/pagination" },
      { title: "Search", href: "/docs/components/search" },
      { title: "Sidebar nav", href: "/docs/components/sidebar-nav" },
      { title: "Skeleton", href: "/docs/components/skeleton" },
      { title: "Tabs", href: "/docs/components/tabs" },
      { title: "Text link", href: "/docs/components/text-link" },
      { title: "Theme toggle", href: "/docs/components/theme-toggle" },
      { title: "Toggle group", href: "/docs/components/toggle-group" },
      { title: "Tooltip", href: "/docs/components/tooltip" },
    ],
  },
  {
    title: "Patterns",
    items: [{ title: "Layout", href: "/docs/patterns/layout" }],
  },
  {
    title: "Themes",
    items: [{ title: "Bunge Hub", href: "/docs/themes/bunge-hub" }],
  },
  {
    title: "More",
    items: [{ title: "Changelog", href: "/docs/changelog" }],
  },
];

export const headerNav: NavItem[] = [
  { title: "Docs", href: "/docs" },
  { title: "Components", href: "/docs/components" },
  { title: "Themes", href: "/docs/themes/bunge-hub" },
];

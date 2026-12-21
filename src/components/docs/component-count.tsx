import { docsNav } from "@/lib/nav";

/** How many components Msingi has, counted from the sidebar, so it goes up by itself. */
export default function ComponentCount() {
  const group = docsNav.find((g) => g.title === "Components");
  return <>{group ? group.items.filter((i) => i.title !== "Overview").length : 0}</>;
}

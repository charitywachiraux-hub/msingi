import { buildSearchIndex } from "@/lib/search-index";

// The ⌘K search reads this. It only reads files, so it is built once with the
// site and served as a static file.
export function GET() {
  return Response.json(buildSearchIndex());
}

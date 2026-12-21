// Turns HTML from React, Vue or Svelte into one comparable form: no framework
// comments, no spaces between tags, attributes and classes in a fixed order.
const VOID = new Set(["img", "input", "br", "hr", "meta", "link", "source", "area", "col", "embed", "track", "wbr"]);

export function normalize(html: string): string {
  return html
    .replace(/<!--[\s\S]*?-->/g, "")
    // Svelte adds this so an image error before the page is interactive isn't lost.
    .replace(/ onerror="this\.__e=event"/g, "")
    .replace(/>\s+</g, "><")
    .replace(/\s+/g, " ")
    .replace(/<([a-zA-Z][\w-]*)((?:\s+[^\s=>/]+(?:="[^"]*")?)*)\s*(\/?)>/g, (_m, tag: string, attrs: string, slash: string) => {
      const list = [...attrs.matchAll(/([^\s=]+)(?:="([^"]*)")?/g)]
        .map(([, k, v]) => {
          if (k === "class") {
            const cls = (v ?? "").replace(/&gt;/g, ">").replace(/&lt;/g, "<").split(/\s+/).filter(Boolean).sort().join(" ");
            return cls ? `class="${cls}"` : "";
          }
          return `${k}="${v ?? ""}"`;
        })
        .filter(Boolean)
        .sort();
      const open = `<${tag}${list.length ? " " + list.join(" ") : ""}>`;
      return slash && !VOID.has(tag.toLowerCase()) ? `${open}</${tag}>` : open;
    })
    .trim();
}

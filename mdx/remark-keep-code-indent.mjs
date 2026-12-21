/**
 * Keeps the indentation of code written inside JSX in MDX, like
 * <CodeBlock code={`...`} />.
 *
 * MDX removes up to two spaces from the start of each line inside JSX, so
 * code samples lost their indentation. This puts each line's spaces back,
 * read from the page's own source.
 */
import { visit } from "unist-util-visit";
import { visit as visitEstree } from "estree-util-visit";

const lead = (line) => line.match(/^[ \t]*/)[0];

function restore(text, source) {
  const out = text.split("\n");
  const src = source.split("\n");
  if (out.length !== src.length) return text;
  return out.map((line, i) => (i === 0 ? line : lead(src[i]) + line.slice(lead(line).length))).join("\n");
}

export default function remarkKeepCodeIndent() {
  return (tree, file) => {
    const source = String(file.value);
    const fix = (estree) => {
      if (!estree) return;
      visitEstree(estree, (node) => {
        if (node.type !== "TemplateElement" || typeof node.start !== "number") return;
        const original = source.slice(node.start, node.end);
        node.value = { raw: restore(node.value.raw, original), cooked: node.value.cooked == null ? node.value.cooked : restore(node.value.cooked, original) };
      });
    };
    visit(tree, (node) => {
      if (node.type === "mdxJsxFlowElement" || node.type === "mdxJsxTextElement") {
        for (const attr of node.attributes ?? []) {
          fix(attr.data?.estree);
          if (attr.value && typeof attr.value === "object") fix(attr.value.data?.estree);
        }
      }
      if (node.type === "mdxFlowExpression" || node.type === "mdxTextExpression") fix(node.data?.estree);
    });
  };
}

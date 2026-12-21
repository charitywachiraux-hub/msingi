import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { CodeBlock } from "@/components/docs/code-block";
import type { FrameworkName } from "@/components/docs/framework";

/**
 * Shows a Msingi component's full source file, read straight from src/msingi.
 * React: name="button" reads button.tsx (or .ts).
 * Vue and Svelte: name="Button" reads vue/Button.vue or svelte/Button.svelte.
 */
export default function ComponentSource({ name, framework = "react" }: { name: string; framework?: FrameworkName }) {
  const dir = path.join(process.cwd(), "src", "msingi");
  let file: string;
  if (framework === "react") {
    const tsx = path.join(dir, `${name}.tsx`);
    file = existsSync(tsx) ? tsx : tsx.replace(/x$/, "");
  } else {
    file = path.join(dir, framework, `${name}.${framework}`);
  }
  const code = readFileSync(file, "utf8");
  const shown = framework === "react" ? path.basename(file) : `${framework}/${path.basename(file)}`;
  return (
    <div className="my-6">
      <CodeBlock code={code} title={`msingi/${shown}`} />
    </div>
  );
}

import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { CodeBlock } from "@/components/docs/code-block";

/** Shows a Msingi component's full source file (.tsx, or .ts), read straight from src/msingi. */
export default function ComponentSource({ name }: { name: string }) {
  const tsx = path.join(process.cwd(), "src", "msingi", `${name}.tsx`);
  const file = existsSync(tsx) ? tsx : tsx.replace(/x$/, "");
  const code = readFileSync(file, "utf8");
  return (
    <div className="my-6">
      <CodeBlock code={code} title={`msingi/${path.basename(file)}`} />
    </div>
  );
}

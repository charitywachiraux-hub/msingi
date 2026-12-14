import { readFileSync } from "node:fs";
import path from "node:path";
import { CodeBlock } from "@/components/docs/code-block";

/** Shows a Msingi component's full source file, read straight from src/msingi. */
export default function ComponentSource({ name }: { name: string }) {
  const file = path.join(process.cwd(), "src", "msingi", `${name}.tsx`);
  const code = readFileSync(file, "utf8");
  return (
    <div className="my-6">
      <CodeBlock code={code} title={`msingi/${name}.tsx`} />
    </div>
  );
}

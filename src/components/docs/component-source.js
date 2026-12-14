import { readFileSync } from "node:fs";
import path from "node:path";
import { CodeBlock } from "@/components/docs/code-block";

/** Shows a Msingi component's full source file, read straight from src/msingi. */
export default function ComponentSource({ name }) {
  const file = path.join(process.cwd(), "src", "msingi", `${name}.js`);
  const code = readFileSync(file, "utf8");
  return (
    <div className="my-6">
      <CodeBlock code={code} title={`msingi/${name}.js`} />
    </div>
  );
}

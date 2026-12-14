"use client";

import { useState } from "react";
import { Chip } from "@/msingi/chip";

const options = ["Health", "Education", "Finance", "Agriculture", "Housing"];

export default function ChipFilterDemo() {
  const [on, setOn] = useState<string[]>(["Health"]);
  const toggle = (o: string) => setOn((list) => (list.includes(o) ? list.filter((x) => x !== o) : [...list, o]));

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap justify-center gap-2">
        {options.map((o) => (
          <Chip key={o} selected={on.includes(o)} onClick={() => toggle(o)}>
            {o}
          </Chip>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">Showing: {on.length ? on.join(", ") : "everything"}</p>
    </div>
  );
}

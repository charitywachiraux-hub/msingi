"use client";

import { useState } from "react";
import { Avatar } from "@/msingi/avatar";
import { Button } from "@/msingi/button";
import { Loading, Skeleton, SkeletonText } from "@/msingi/skeleton";

const people = [
  { name: "Amina Otieno", role: "Edited the annual report" },
  { name: "Brian Mwangi", role: "Shared the budget summary" },
  { name: "Carol Njeri", role: "Added meeting notes" },
];

/** A short list that can be switched between loading and loaded. */
export function ListDemo() {
  const [loading, setLoading] = useState(true);
  return (
    <div className="w-full max-w-sm space-y-4">
      <Button size="sm" onClick={() => setLoading((l) => !l)}>
        {loading ? "Show the loaded list" : "Show loading again"}
      </Button>
      {loading ? (
        <Loading label="Loading activity" className="space-y-4">
          {people.map((p) => (
            <div key={p.name} className="flex items-center gap-3">
              <Skeleton shape="circle" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3.5 w-28" />
                <Skeleton className="h-3 w-44" />
              </div>
            </div>
          ))}
        </Loading>
      ) : (
        <ul className="space-y-4">
          {people.map((p) => (
            <li key={p.name} className="flex items-center gap-3">
              <Avatar name={p.name} decorative />
              <div>
                <p className="text-sm font-medium leading-tight">{p.name}</p>
                <p className="text-xs text-muted-foreground">{p.role}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function ShapesDemo() {
  return (
    <Loading label="Loading item" className="w-full max-w-sm space-y-4">
      <Skeleton shape="block" />
      <div className="flex items-center gap-3">
        <Skeleton shape="circle" />
        <Skeleton className="w-32" />
      </div>
      <SkeletonText lines={3} />
    </Loading>
  );
}

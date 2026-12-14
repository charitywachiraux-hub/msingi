"use client";

import { Chip } from "@/msingi/chip";

export default function ChipKindsDemo() {
  return (
    <>
      <Chip>Static</Chip>
      <Chip onClick={() => {}}>Interactive</Chip>
      <Chip selected>Selected</Chip>
      <Chip selected={false}>Not selected</Chip>
    </>
  );
}

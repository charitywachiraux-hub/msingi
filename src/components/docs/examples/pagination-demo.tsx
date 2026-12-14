"use client";

import { useState } from "react";
import { Pagination } from "@/msingi/pagination";
import type { ButtonSize } from "@/msingi/button";

interface PaginationDemoProps {
  /** Leave out to show the "only know there is more" version. */
  totalPages?: number;
  /** For the hasMore version: the last page there is. */
  lastPage?: number;
  start?: number;
  size?: ButtonSize;
  siblings?: number;
}

/** A working Pagination for the docs: clicking changes the page. */
export default function PaginationDemo({ totalPages, lastPage = 4, start = 1, size, siblings }: PaginationDemoProps) {
  const [page, setPage] = useState(start);

  return (
    <div className="flex flex-col items-center gap-3">
      <Pagination
        page={page}
        totalPages={totalPages}
        hasMore={totalPages ? undefined : page < lastPage}
        onPageChange={setPage}
        size={size}
        siblings={siblings}
      />
      <p className="text-xs text-muted-foreground" aria-live="polite">
        Showing page {page}
      </p>
    </div>
  );
}

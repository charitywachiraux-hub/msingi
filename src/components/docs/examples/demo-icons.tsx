// Simple stroke icons for the docs examples. Msingi's icon set isn't chosen yet.

function Icon({ d }: { d: string }) {
  return (
    <svg
      aria-hidden="true"
      className="size-4 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}

export const CopyIcon = () => <Icon d="M8 8h11v11H8zM5 16V5h11" />;
export const DownloadIcon = () => <Icon d="M12 4v11m-4-4 4 4 4-4M5 19h14" />;
export const ShareIcon = () => <Icon d="M4 12v7h16v-7M12 3v12M8 7l4-4 4 4" />;
export const TrashIcon = () => <Icon d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />;

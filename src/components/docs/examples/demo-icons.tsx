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
export const SearchIcon = () => <Icon d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4" />;
export const FilterIcon = () => <Icon d="M4 5h16l-6 8v6l-4-2v-4z" />;
export const DocumentIcon = () => <Icon d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6" />;

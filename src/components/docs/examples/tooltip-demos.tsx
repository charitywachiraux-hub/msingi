import { Button } from "@/msingi/button";
import { InfoTip, Tooltip } from "@/msingi/tooltip";

// Simple stroke icons for the examples. Msingi's icon set isn't chosen yet.
function Icon({ d }: { d: string }) {
  return (
    <svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

const icons = {
  copy: "M8 8h11v11H8zM5 16V5h11",
  download: "M12 4v11m-4-4 4 4 4-4M5 19h14",
  share: "M4 12v7h16v-7M12 3v12M8 7l4-4 4 4",
  trash: "M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3",
};

// Button has no icon-only size yet, so square it up here.
const iconButton = "w-8 px-0!";

export function ToolbarDemo() {
  return (
    <div className="flex gap-1">
      <Tooltip content="Copy link">
        <Button variant="text" className={iconButton} aria-label="Copy link">
          <Icon d={icons.copy} />
        </Button>
      </Tooltip>
      <Tooltip content="Download PDF">
        <Button variant="text" className={iconButton} aria-label="Download PDF">
          <Icon d={icons.download} />
        </Button>
      </Tooltip>
      <Tooltip content="Share">
        <Button variant="text" className={iconButton} aria-label="Share">
          <Icon d={icons.share} />
        </Button>
      </Tooltip>
      <Tooltip content="Delete">
        <Button variant="text" className={iconButton} aria-label="Delete">
          <Icon d={icons.trash} />
        </Button>
      </Tooltip>
    </div>
  );
}

export function SideDemo() {
  return (
    <div className="flex gap-3">
      <Tooltip content="Shows above">
        <Button>Top</Button>
      </Tooltip>
      <Tooltip content="Shows below" side="bottom">
        <Button>Bottom</Button>
      </Tooltip>
    </div>
  );
}

export function InfoTipDemo() {
  return (
    <p className="flex items-center gap-1 text-sm">
      Attendance rate
      <InfoTip content="Sittings the member attended, out of all sittings since they were sworn in. Committee sittings are not counted." />
      <span className="ml-2 font-medium tabular-nums">82%</span>
    </p>
  );
}

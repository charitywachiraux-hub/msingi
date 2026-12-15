import { Button } from "@/msingi/button";
import { InfoTip, Tooltip } from "@/msingi/tooltip";
import { CopyIcon, DownloadIcon, ShareIcon, TrashIcon } from "./demo-icons";

// Each demo matches, line for line, the code shown next to it on the page.

export function IntroDemo() {
  return (
    <Tooltip content="Copy link" open>
      <Button variant="text" iconOnly aria-label="Copy link">
        <CopyIcon />
      </Button>
    </Tooltip>
  );
}

export function SideDemo() {
  return (
    <div className="flex gap-16">
      <Tooltip content="Shows above" open>
        <Button>Top</Button>
      </Tooltip>
      <Tooltip content="Shows below" side="bottom" open>
        <Button>Bottom</Button>
      </Tooltip>
    </div>
  );
}

export function ToolbarDemo() {
  return (
    <div className="flex gap-1">
      <Tooltip content="Copy link">
        <Button variant="text" iconOnly aria-label="Copy link">
          <CopyIcon />
        </Button>
      </Tooltip>
      <Tooltip content="Download PDF">
        <Button variant="text" iconOnly aria-label="Download PDF">
          <DownloadIcon />
        </Button>
      </Tooltip>
      <Tooltip content="Share">
        <Button variant="text" iconOnly aria-label="Share">
          <ShareIcon />
        </Button>
      </Tooltip>
      <Tooltip content="Delete">
        <Button variant="text" iconOnly aria-label="Delete">
          <TrashIcon />
        </Button>
      </Tooltip>
    </div>
  );
}

export function InfoTipDemo() {
  return (
    <p className="flex items-center gap-1 text-sm">
      Attendance rate
      <InfoTip
        label="About attendance rate"
        content="Sittings the member attended, out of all sittings since they were sworn in."
        open
      />
    </p>
  );
}

export function InfoTipTryDemo() {
  return (
    <p className="flex items-center gap-1 text-sm">
      Attendance rate
      <InfoTip
        label="About attendance rate"
        content="Sittings the member attended, out of all sittings since they were sworn in."
      />
    </p>
  );
}

import { useState } from "react";
import { Button } from "../../src/msingi/button";
import { Chip } from "../../src/msingi/chip";
import { TextLink } from "../../src/msingi/text-link";
import { Loading, Skeleton, SkeletonText } from "../../src/msingi/skeleton";
import { Avatar } from "../../src/msingi/avatar";
import { Alert } from "../../src/msingi/alert";
import { Breadcrumbs } from "../../src/msingi/breadcrumbs";
import { Stepper } from "../../src/msingi/stepper";
import { EmptyState } from "../../src/msingi/empty-state";
import { ChipGroup } from "../../src/msingi/chip-group";
import { ChevronRightIcon, PlusIcon, SearchIcon } from "../../src/msingi/icons";

const topics = ["Health", "Education", "Water"];

export default function ReactDemo() {
  const [on, setOn] = useState(["Health"]);
  const [count, setCount] = useState(0);
  return (
    <div className="space-y-6" data-demo="react">
      <div className="flex flex-wrap gap-2">
        <Button variant="filled" onClick={() => setCount(count + 1)} iconStart={<PlusIcon />}>Add ({count})</Button>
        <Button iconEnd={<ChevronRightIcon />}>Next</Button>
        <Button variant="text" size="sm">Cancel</Button>
        <Button disabled>Disabled</Button>
        <Button iconOnly aria-label="Search"><SearchIcon /></Button>
      </div>
      <div className="flex flex-wrap gap-2">
        {topics.map((t) => (
          <Chip key={t} selected={on.includes(t)} onClick={() => setOn(on.includes(t) ? on.filter((x) => x !== t) : [...on, t])}>{t}</Chip>
        ))}
        <Chip>Static</Chip>
      </div>
      <ChipGroup label="Topics" items={["Health","Education","Water","Roads","Farming","Trade","Energy"]} step={3} />
      <p className="text-sm">Read <TextLink href="#button">the Button page</TextLink> or <TextLink href="https://example.com">an outside site</TextLink>. <TextLink href="#about" variant="quiet">Quiet link</TextLink></p>
      <Loading label="Loading activity" className="space-y-3">
        <div className="flex items-center gap-3"><Skeleton shape="circle" /><SkeletonText lines={2} className="flex-1" /></div>
        <Skeleton shape="block" className="h-12" />
      </Loading>
      <div className="flex items-center gap-2">
        <Avatar name="Amina Hassan" />
        <Avatar name="Wanjiru" size="lg" shape="square" />
        <Avatar name="Brian Mwangi" size="sm" />
        <Avatar name="Broken Photo" src="/no-such-photo.jpg" />
      </div>
      <Alert title="Shared with everyone">Anyone with the link can see it.</Alert>
      <Alert tone="warning" title="Almost full">You've used 90% of your space.</Alert>
      <Alert tone="error" title="Changes not saved" action={<Button size="sm">Try again</Button>}>The connection dropped.</Alert>
      <Breadcrumbs items={[{ title: "Items", href: "#items" }, { title: "Reports", href: "#reports" }, { title: "Annual report" }]} />
      <Stepper orientation="auto" aria-label="Order progress" steps={[{ label: "Ordered", status: "done", helperText: "1 Dec" }, { label: "Shipped", status: "current", helperText: "3 Dec" }, { label: "Delivered", status: "upcoming" }]} />
      <EmptyState title="No items match these filters" description="Try a different status." icon={<SearchIcon />} action={<Button>Clear filters</Button>} />
    </div>
  );
}

var e={requirements:[`React 19`,`Optional: @hugeicons/core-free-icons – its icon objects can be passed straight to icon`],whenToUse:[`A list, table or board that has nothing in it yet – say what will show up and offer the first step`,`A search or filter that matched nothing – with a button that clears it`,`A side panel or page with nothing picked – bare, without a frame`],whenNotToUse:[`While the data is still loading – show skeletons or the Thinking Loader, then the empty state only if it stays empty`,`Errors or a failed load – say what went wrong in a Toaster or inline, with a retry`,`A first-run checklist with several steps – use the Setup Guide`],usage:`import { Calendar03Icon, PlusSignIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export function Schedules({ schedules, onNew }: { schedules: { id: string }[]; onNew: () => void }) {
  if (!schedules.length) {
    return (
      <EmptyState
        icon={Calendar03Icon}
        title="No schedules yet"
        text="Runs you ask an agent to repeat show up here, with their next time."
        action={
          <Button variant="secondary" size="sm" icon={<HugeiconsIcon icon={PlusSignIcon} size={16} />} onClick={onNew}>
            New schedule
          </Button>
        }
      />
    );
  }
  return null; // …the list
}`,examples:[{title:`Bare, filling a panel`,code:`<div style={{ height: 240 }}>
  <EmptyState bare tall title="Nothing open" text="Pick a run to see its steps, tokens and cost." />
</div>`}],props:[{name:`title`,type:`ReactNode`,description:`Required. What's empty, e.g. "No schedules yet"`},{name:`text`,type:`ReactNode`,description:`One line on what will show up here, or how to get there – balanced over two lines when it wraps`},{name:`action`,type:`ReactNode`,description:`The first step, usually a small secondary Button; several sit in a row and wrap`},{name:`icon`,type:`ReactNode | HugeIcon`,default:`a file`,description:`The glyph on a small white card – an inline SVG or a Hugeicons icon object, drawn 20px at a 1.75 stroke; null leaves the card out`},{name:`bare`,type:`boolean`,default:`false`,description:`Without the dashed frame – for a panel or page where it is the only content`},{name:`tall`,type:`boolean`,default:`false`,description:`Fills its parent's height and centres itself in it – for a list or table area that keeps its size`},{name:`...div props`,type:`ComponentProps<"div">`,description:`className, style, id, role, ref and the rest go to the outer <div>`}],accessibility:[`Plain text and the button you pass – nothing is hidden from screen readers except the decorative icon`,`When it replaces a list after a search or filter, announce the change: give a wrapper role="status" or aria-live="polite"`,`The action keeps its own focus ring; the empty state itself takes no focus`],responsive:[`Centered and as wide as its parent; the text stops at 430px and wraps in balance`,`Long titles and unbroken words wrap instead of running out`,`Below 560px the frame tightens to 36px top and 18px at the sides`,`Dark mode built in: switches when an ancestor (usually <html>) has the class dark or data-theme="dark"`],related:[`button`,`setup-guide`,`toaster`,`thinking-loader`]};export{e as docs};
var e={requirements:[`React 19`],whenToUse:[`A task that needs the whole attention before going on: create a task, edit an agent, invite people, connect an app`,`A confirmation before something that can't be undone – delete an agent, cancel a subscription, revoke a key (use AlertDialog)`,`Content that should open over the page and come back to the same place when it closes`],whenNotToUse:[`A short form or a few settings next to the button that asks for them – use the Popover, which doesn't block the page`,`A list of actions or choices – use the Dropdown Menu`,`Searching and running commands – use the Command Menu`,`A short status after an action, like "Saved" or "Deleted · Undo" – use the Toaster; an undo is often kinder than a confirm`,`Nothing to show yet – use the Empty State`],usage:`import { useState } from "react";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function EditAgent({ agent, onSave }: { agent: { name: string }; onSave: (name: string) => void }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(agent.name);

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
      trigger={<Button variant="secondary">Edit</Button>}
      title="Edit agent"
      description="Changes apply from its next run."
      footer={
        <>
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              onSave(name);
              setOpen(false);
            }}
          >
            Save
          </Button>
        </>
      }
    >
      <input aria-label="Name" value={name} onChange={(e) => setName(e.target.value)} />
    </Dialog>
  );
}`,examples:[{title:`Confirm before deleting – AlertDialog`,code:`import { AlertDialog } from "@/components/ui/dialog";

<AlertDialog
  trigger={<Button variant="destructive">Cancel subscription</Button>}
  title="Cancel your subscription?"
  description="You keep Pro until March 14, then the workspace moves to Free."
  cancelLabel="Keep plan"
  confirmLabel="Cancel subscription"
  danger
  // A promise keeps it open with a busy button until it settles
  onConfirm={() => api.cancelSubscription()}
/>`},{title:`Uncontrolled, with only a trigger`,code:`<Dialog trigger={<Button variant="ghost">What's a credit?</Button>} title="Credits" size="sm">
  A run costs what its model reads and writes. Longer runs cost a little more.
</Dialog>`},{title:`Inside an app frame instead of the whole window`,code:`// The frame needs position: relative (and usually overflow: hidden)
<div style={{ position: "relative", height: 480, overflow: "hidden" }}>
  <Dialog contained open={open} onOpenChange={setOpen} title="New project">
    …
  </Dialog>
</div>`},{title:`Pick the control that gets the focus`,code:`const field = useRef<HTMLTextAreaElement>(null);

<Dialog open={open} onOpenChange={setOpen} title="Reply" initialFocus={field}>
  <textarea ref={field} aria-label="Reply" />
</Dialog>
// Or mark it: <textarea data-autofocus />`}],props:[{name:`open`,type:`boolean`,description:`Shows it – pass it with onOpenChange to control it, or leave both out and use trigger`},{name:`defaultOpen`,type:`boolean`,default:`false`,description:`Open from the start when it isn't controlled`},{name:`onOpenChange`,type:`(open: boolean) => void`,description:`Called with false on Escape, a backdrop press, the × (and AlertDialog's buttons), with true from the trigger`},{name:`trigger`,type:`ReactElement`,description:`A button that opens it – it keeps its own onClick, gets aria-haspopup and aria-expanded, and the focus comes back to it on close`},{name:`title`,type:`ReactNode`,description:`Required. The heading – also the dialog's accessible name (aria-labelledby)`},{name:`description`,type:`ReactNode`,description:`A quiet line under the title, read out with it (aria-describedby)`},{name:`children`,type:`ReactNode`,description:`The content – it scrolls when it is taller than the window, a hairline shows at the edge that has more`},{name:`footer`,type:`ReactNode`,description:`The actions on the gray tray below the card, aligned to the end – they stay in view while the content scrolls and wrap rather than squeeze`},{name:`size`,type:`"sm" | "md" | "lg"`,default:`"md" (AlertDialog "sm")`,description:`400, 480 or 720px wide – never wider than the window`},{name:`width`,type:`number | string`,description:`Any width instead of a size, e.g. 560 or "40rem"`},{name:`closeOnBackdrop`,type:`boolean`,default:`true`,description:`A press on the backdrop closes it. Off, the card gives a small nudge instead. AlertDialog never closes this way`},{name:`closeButton`,type:`boolean`,default:`true`,description:`The × in the corner. AlertDialog has none – its Cancel is the way out`},{name:`closeLabel`,type:`string`,default:`"Close"`,description:`The ×'s accessible name and tooltip – for other languages`},{name:`initialFocus`,type:`RefObject<HTMLElement>`,description:`The control that gets the focus on open. By default: an element with data-autofocus, else the first control in the content, then in the footer`},{name:`contained`,type:`boolean`,default:`false`,description:`Stays inside its nearest positioned parent – an app frame, a preview – instead of covering the window; Tab still goes round inside`},{name:`...dialog props`,type:`ComponentProps<"dialog">`,description:`className, style, id, aria-* … go to the <dialog> layer`}],keyboard:[{keys:[`Tab`],description:`Moves through the controls inside and goes round – the page behind can't be reached`},{keys:[`Esc`],description:`Closes it (AlertDialog: cancels) – a menu or popover opened inside closes first`},{keys:[`Enter`],description:`Clicks the focused button – in AlertDialog that is the safe one first`}],accessibility:[`A native <dialog> opened with showModal(): the top layer, everything behind it inert, the focus kept inside by the browser`,`Named by its title and described by its description; AlertDialog has role="alertdialog"`,`On open the focus moves to the first control (or initialFocus); on close it goes back to the trigger, or to whatever had it before`,`AlertDialog puts the focus on the safe button, never closes on a backdrop press, and its busy confirm sets aria-busy`,`contained keeps aria-modal and loops Tab itself, since the page around it isn't inert`],motion:[`The backdrop fades in, the tray with its card rises and scales from 97% – the way out is quicker and shrinks it slightly`,`As a sheet on phones it slides up from the bottom and back down`,`With prefers-reduced-motion it appears and goes at once`],responsive:[`On phones (or in a frame narrower than 520px) it becomes a sheet from the bottom: full width, the actions within the thumb's reach and above the home bar, AlertDialog's two buttons sharing the row`,`Long content scrolls inside while the title and the actions stay put; long titles and unbroken words wrap`,`The page under it stops scrolling while it is open, without shifting sideways`,`Touch screens get bigger buttons and a bigger ×`,`Dark mode built in: switches when an ancestor (usually <html>) has the class dark or data-theme="dark"`],related:[`popover`,`dropdown-menu`,`command-menu`,`toaster`,`button`]};export{e as docs};
var e={requirements:[`React 19`],whenToUse:[`A short form next to the button that asks for it: a schedule, an invite, a request, a rename`,`A few settings or an explanation that should stay close to what it is about`,`The base for your own floating panels – it handles where it goes, the top layer, outside presses, Escape and the focus`],whenNotToUse:[`A list of actions or choices – use the Dropdown Menu, which adds the menu roles and keys`,`Picking a value for a form field – use the Select`,`Something that needs the whole attention or a decision first – use a dialog`,`A short status after an action – use the Toaster`],usage:`import { useState } from "react";
import { Popover } from "@/components/ui/popover-clean";

export function InviteButton({ onInvite }: { onInvite: (email: string) => void }) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");

  return (
    // The Popover attaches to its parent – wrap the trigger and the Popover in one element
    <span style={{ display: "inline-flex" }}>
      <button type="button" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        Invite members
      </button>
      <Popover open={open} onClose={() => setOpen(false)} align="end" width={300} title="Invite to the workspace" description="They get an email with a link to join.">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onInvite(email);
            setOpen(false);
          }}
        >
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" aria-label="Email address" />
          <button type="submit">Send invite</button>
        </form>
      </Popover>
    </span>
  );
}`,props:[{name:`open`,type:`boolean`,description:`Shows it – the Popover is always controlled`},{name:`onClose`,type:`() => void`,description:`Called on a press outside, Escape, or when the focus leaves trigger and popover – set open to false here`},{name:`side`,type:`"bottom" | "top" | "right" | "left"`,default:`"bottom"`,description:`Where it opens; flips to the other side when that has more room, and goes under or above when there is no room beside it`},{name:`align`,type:`"start" | "center" | "end"`,default:`"start"`,description:`Which edges line up – left/right above or below, top/bottom beside it; switches when it would stick out`},{name:`offset`,type:`number`,default:`6`,description:`Gap to the trigger in px`},{name:`anchor`,type:`RefObject<HTMLElement>`,description:`What it attaches to; by default its parent element. The trigger (focused again on close) is the anchor itself or its first control`},{name:`title`,type:`ReactNode`,description:`A heading at the top – also the popover's accessible name`},{name:`description`,type:`ReactNode`,description:`A quiet line under the title, read out with it`},{name:`width`,type:`number | string`,description:`The card's width; by default it fits its content (never wider than the window)`},{name:`focusOnOpen`,type:`boolean`,default:`true`,description:`Moves the focus to the first control inside when it opens, or onto the card when there is none`},{name:`unstyled`,type:`boolean`,default:`false`,description:`Only the placing, flipping and closing – no card, padding or type of its own, so your className draws it (e.g. a menu or a card you already have)`},{name:`role`,type:`string`,default:`"dialog"`,description:`A non-modal dialog by default`},{name:`...div props`,type:`ComponentProps<"div">`,description:`className, style, aria-label, id, ref … go to the card`}],keyboard:[{keys:[`Tab`],description:`Moves through the controls inside; tabbing out of trigger and popover closes it`},{keys:[`Esc`],description:`Closes it – the focus goes back to the trigger. A menu opened inside closes first`}],accessibility:[`A non-modal role="dialog", named by the title (aria-labelledby) and described by the description; without a title, pass aria-label`,`Give the trigger aria-haspopup="dialog" and aria-expanded – the usage shows how`,`On open the focus moves to the first control inside; however it closes, if the focus was inside, the trigger gets it back`,`Open from the first render (a restored view) it leaves the focus where it is`],motion:[`Fades and scales in from the side and corner it is attached to – after a flip, from the new side`,`With prefers-reduced-motion it appears at once`],responsive:[`It lives in the top layer (popover), so a card's overflow or z-index never cuts it; it follows its anchor on scroll and resize`,`Always fully on screen: it flips sides, switches the edge it lines up with and is pushed inside the window as a last resort; too tall, it scrolls`,`Touch screens get 15px text and a little more padding`,`Dark mode built in: switches when an ancestor (usually <html>) has the class dark or data-theme="dark"`],related:[`dropdown-menu`,`select`,`toaster`,`filter-menu`]};export{e as docs};
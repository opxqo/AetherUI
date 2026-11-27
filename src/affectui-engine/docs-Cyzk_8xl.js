var e={requirements:[`React 19`,`Optional: @hugeicons/core-free-icons – its icon objects can be passed straight to icon`],whenToUse:[`Toolbar tools whose icon says it all: search, filter, sort, more`,`Actions under a message or on a row: copy, like, regenerate – as quiet ghost buttons`,`A tool that stays on, like pinned only or a side panel – pressed makes it a toggle`],whenNotToUse:[`When the icon alone isn't clear, or for the main action of a page – use the Button with a label`,`Choosing one of a few views (grid or list) – use the Segmented Control`,`On or off settings that are saved – use the Switch`],usage:`import { useState } from "react";
import { FilterHorizontalIcon, PinIcon, PlusSignIcon } from "@hugeicons/core-free-icons";
import { IconButton } from "@/components/ui/icon-button";

export function RunsToolbar({ onNew }: { onNew: () => void }) {
  const [pinned, setPinned] = useState(false);

  return (
    <div style={{ display: "flex", gap: 6 }}>
      <IconButton variant="secondary" icon={FilterHorizontalIcon} label="Filter" />
      <IconButton
        variant="secondary"
        icon={PinIcon}
        label="Pinned runs only"
        pressed={pinned}
        onClick={() => setPinned((p) => !p)}
      />
      <IconButton variant="primary" icon={PlusSignIcon} label="New run" onClick={onNew} />
    </div>
  );
}`,examples:[{title:`With your own SVG`,code:`<IconButton
  label="Close"
  icon={
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  }
/>`}],props:[{name:`icon`,type:`ReactNode | HugeIcon`,description:`The glyph – an inline SVG or image, or a Hugeicons icon object, which is drawn inline at a 1.75 stroke. It takes the button's color`},{name:`label`,type:`string`,description:`Required. What it does – the accessible name (aria-label) and the tooltip`},{name:`variant`,type:`"ghost" | "secondary" | "primary"`,default:`"ghost"`,description:`ghost: just the icon, a soft wash on hover · secondary: white with a 1px edge, for toolbars · primary: the dark gradient of the primary Button`},{name:`size`,type:`"sm" | "md"`,default:`"md"`,description:`32 × 32 with a 16px icon, or 40 × 40 with an 18px icon – the heights of the Button`},{name:`pressed`,type:`boolean`,description:`Makes it a toggle: sets aria-pressed and keeps the gray layer while true. Leave it out for a plain button`},{name:`title`,type:`string`,default:`label`,description:`The tooltip; pass "" to leave it out, e.g. when a custom tooltip wraps the button`},{name:`...button props`,type:`ComponentProps<"button">`,description:`onClick, disabled, type, aria-expanded, ref and the rest go to the real <button>`}],keyboard:[{keys:[`Enter`,`Space`],description:`Clicks it – or flips it when it's a toggle`},{keys:[`Tab`],description:`Moves to the next control`}],accessibility:[`A real <button>; the label is its aria-label, so screen readers never hear just "button"`,`With pressed it's announced as a toggle button, pressed or not pressed`,`The icon is hidden from screen readers`,`The ring shows only under keyboard focus (:focus-visible), never after a click`],motion:[`Colors and shadow fade on hover; it dips slightly while pressed down`,`With prefers-reduced-motion it changes instantly and doesn't dip`],responsive:[`Touch screens keep the look and get an invisible ring around it that takes the tap – the small size grows to 42 × 42`,`Dark mode built in: switches when an ancestor (usually <html>) has the class dark or data-theme="dark"`],related:[`button`,`segmented-control`,`message-actions`,`reaction-bar`]};export{e as docs};
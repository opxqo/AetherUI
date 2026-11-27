var e={requirements:[`React 19`],whenToUse:[`Filters where several can be on at once: Running, Needs you, Failed – type="multiple"`,`A formatting or view toolbar: bold, italic, code; visible columns; layers on a map`,`One optional choice that can also be none, like Group by Agent, Model or Day – type="single", pressing it again clears it`],whenNotToUse:[`Exactly one of a few views must always be picked (List / Board) – use the Segmented Control`,`A single on or off setting – use the Switch, or an Icon Button with pressed for one tool`,`Many options or long labels – use the Filter Menu or the Select`,`Choices saved later with a form – use Checkboxes`],usage:`import { useState } from "react";
import { ToggleGroup } from "@/components/ui/toggle-group-clean";

export function RunFilters() {
  const [status, setStatus] = useState(["running", "needs-you"]);

  return (
    <ToggleGroup
      aria-label="Show runs"
      value={status}
      onChange={setStatus}
      items={[
        { value: "running", label: "Running" },
        { value: "needs-you", label: "Needs you" },
        { value: "done", label: "Done" },
        { value: "failed", label: "Failed" },
      ]}
    />
  );
}`,examples:[{title:`One or none`,code:`const [group, setGroup] = useState<string | null>("agent");

<ToggleGroup
  type="single"
  aria-label="Group by"
  value={group}
  onChange={setGroup}
  items={[
    { value: "agent", label: "Agent" },
    { value: "model", label: "Model" },
    { value: "day", label: "Day" },
  ]}
/>`},{title:`Icon toolbar`,code:`<ToggleGroup
  size="sm"
  variant="tray"
  aria-label="Formatting"
  defaultValue={["bold"]}
  items={[
    { value: "bold", icon: <BoldIcon />, ariaLabel: "Bold" },
    { value: "italic", icon: <ItalicIcon />, ariaLabel: "Italic" },
    { value: "code", icon: <CodeIcon />, ariaLabel: "Code" },
  ]}
/>`}],props:[{name:`items`,type:`ToggleGroupItem[]`,description:`{ value, label?, icon?, ariaLabel?, disabled? } – give icon-only items an ariaLabel, it's also their tooltip`},{name:`type`,type:`"multiple" | "single"`,default:`"multiple"`,description:`multiple: any number can be on, the value is a list · single: at most one, pressing it again turns it off`},{name:`value`,type:`string[] | string | null`,description:`Controlled value – a list with type="multiple", one value or null with type="single"`},{name:`defaultValue`,type:`string[] | string | null`,description:`Starting value when uncontrolled – nothing on by default`},{name:`onChange`,type:`(value: string[]) => void | (value: string | null) => void`,description:`Called with the new value; a list keeps the items' order, null when the single item was turned off`},{name:`variant`,type:`"buttons" | "tray"`,default:`"buttons"`,description:`Separate quiet chips with a hairline – the pressed ones filled light gray – that wrap onto a new line, or a compact light-gray track with pressed items raised in white`},{name:`size`,type:`"sm" | "md" | "lg"`,default:`"md"`,description:`24, 28 or 32px tall (36px+ on touch screens); md is 13px text with 4px 10px padding`},{name:`disabled`,type:`boolean`,default:`false`,description:`Disables every item`},{name:`aria-label`,type:`string`,description:`Names the group – or use aria-labelledby`},{name:`className`,type:`string`,description:`Extra class on the root`}],keyboard:[{keys:[`Tab`],description:`Focuses the group once – the item last used, or the first one that's on`},{keys:[`←`,`→`],description:`Moves between the items, wrapping around (↑ ↓ too); turned around in right-to-left pages`},{keys:[`Home`,`End`],description:`Moves to the first or last item`},{keys:[`Space`,`Enter`],description:`Turns the focused item on or off`}],accessibility:[`A role="group" of real buttons with aria-pressed – screen readers say pressed or not pressed for each`,`Arrow keys only move the focus; nothing changes until Space or Enter, so moving through a filter row is safe`,`One tab stop for the whole group (roving tabindex); disabled items are skipped`,`Icon-only items need ariaLabel – it names them and shows as the tooltip`,`The ring shows only under keyboard focus (:focus-visible), never after a click`],motion:[`A pressed item's fill grows in from its middle and fades; it dips slightly while held down`,`With prefers-reduced-motion it changes instantly and doesn't dip`],responsive:[`buttons wrap onto a new line when they don't fit; the tray scrolls sideways instead`,`Long labels end in … rather than pushing past the container`,`Touch screens get items at least 36px tall`,`Dark mode built in: switches when an ancestor (usually <html>) has the class dark or data-theme="dark"`],related:[`segmented-control`,`icon-button`,`filter-menu`,`switch`,`checkbox`]};export{e as docs};
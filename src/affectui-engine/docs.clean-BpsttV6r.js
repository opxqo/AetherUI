var e={requirements:[`React 19`],whenToUse:[`Counts and limits people tune in small steps: tokens per run, parallel agents, retries, seats, a budget, a temperature`,`Settings forms where the value has bounds – it never lets a number past min or max get saved`],whenNotToUse:[`Numbers nobody counts up or down – phone numbers, card numbers, IDs, ZIP codes: use the Text Field`,`Picking roughly from a wide range where the exact value matters less – a slider says that better`,`A handful of fixed choices (1, 2, 4, 8) – use the Segmented Control or the Select`],usage:`import { useState } from "react";
import { NumberInput } from "@/components/ui/number-input-clean";

export function RunLimits() {
  const [tokens, setTokens] = useState<number | null>(32000);

  return (
    <form className="grid gap-4">
      <NumberInput
        label="Max tokens per run"
        unit="tokens"
        value={tokens}
        onValueChange={setTokens}
        min={1000}
        max={200000}
        step={1000}
        hint="The answer stops here."
      />
      <NumberInput
        label="Budget per run"
        name="budget"
        prefix="$"
        defaultValue={25}
        min={0}
        max={100}
        step={5}
        formatOptions={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
      />
    </form>
  );
}`,props:[{name:`value`,type:`number | null`,description:`The number; null is an empty field. Use it with onValueChange to control the field`},{name:`defaultValue`,type:`number | null`,default:`null`,description:`The starting number when the field keeps its own value`},{name:`onValueChange`,type:`(value: number | null) => void`,description:`Called after every step, and when typing is done (blur or Enter) – with the clamped number, or null when emptied`},{name:`min`,type:`number`,description:`The lowest value: typing less is raised to it, − and Home stop there`},{name:`max`,type:`number`,description:`The highest value: typing more is lowered to it, + and End stop there`},{name:`step`,type:`number`,default:`1`,description:`What − / + and the arrow keys add or take away; steps land on multiples of it (counted from min)`},{name:`largeStep`,type:`number`,default:`step × 10`,description:`What Page Up / Page Down add or take away`},{name:`unit`,type:`ReactNode`,description:`Quiet text right after the value – "tokens", "%", "ms"; read out with the value`},{name:`prefix`,type:`ReactNode`,description:`Quiet text or a 16px icon before the value – e.g. "$"`},{name:`locale`,type:`string`,default:`the browser's`,description:`Shows and reads the number in this locale – 4,000 in en-US, 4.000 in de-DE; typing follows the same separators`},{name:`formatOptions`,type:`Intl.NumberFormatOptions`,description:`How the value is shown once you leave the field, e.g. { maximumFractionDigits: 2 } or { style: "percent" } (then 0.25 shows 25%)`},{name:`label`,type:`ReactNode`,description:`Shown above the field; clicking it focuses the input`},{name:`hint`,type:`ReactNode`,description:`A quiet line under the field – the error takes its place while there is one`},{name:`error`,type:`ReactNode`,description:`Marks the field invalid (red edge, aria-invalid) and shows the message where the hint was`},{name:`optional`,type:`boolean`,default:`false`,description:`Adds "Optional" next to the label`},{name:`size`,type:`"sm" | "md" | "lg"`,default:`"md"`,description:`28 · 32 · 36px high; taller on touch screens`},{name:`name`,type:`string`,description:`Sends the plain number (4000, not "4,000") with the form, through a hidden input`},{name:`inputClassName`,type:`string`,description:`Extra class on the input itself`},{name:`...input props`,type:`ComponentProps<"input">`,description:`placeholder, disabled, readOnly, required, onBlur, onKeyDown, aria-label, ref and the rest go to the input`}],keyboard:[{keys:[`↑`,`↓`],description:`One step up or down`},{keys:[`Page Up`,`Page Down`],description:`A large step (10 steps by default)`},{keys:[`Home`,`End`],description:`Jumps to min or max, when they're set`},{keys:[`Enter`],description:`Takes what's typed – clamped and formatted – and submits the form as usual`},{keys:[`Esc`],description:`Drops what's typed and goes back to the last value`},{keys:[`Tab`],description:`Moves into the field – one stop per field; − and + are for the pointer, the arrow keys step`}],accessibility:[`The input has role="spinbutton" with aria-valuenow, aria-valuemin, aria-valuemax and a readable aria-valuetext ("$25.00", "32,000 tokens")`,`− and + are labelled buttons tied to the input with aria-controls; at a limit they stay focusable and say so with aria-disabled, so focus never drops`,`The hint and the error are linked with aria-describedby; an error sets aria-invalid and is announced politely`,`Holding − or + keeps stepping, first after a pause, then faster; it stops at the limit`,`Phones get a number pad – with a decimal key when the value has decimals, the full keyboard when it can go below zero`,`Focus firms up the field's edge – no ring around the field; the buttons get a clear outline under keyboard focus`],motion:[`Each step rolls the new value in from the direction it moved – up for +, down for −`,`The hint swaps for an error out of a short blur, without moving anything below`,`With prefers-reduced-motion the value just changes`],responsive:[`Fills its container; the value hugs its text so the unit sits right after it, and − / + keep their place at the end`,`Very long numbers fit to the field and are cut with an ellipsis before the buttons move`,`Touch screens get taller fields, 32px buttons with a larger hit area and 16px text, so iOS doesn't zoom in`,`Dark mode built in: switches when an ancestor (usually <html>) has the class dark or data-theme="dark"`],related:[`text-field`,`form-field`,`segmented-control`,`select`]};export{e as docs};
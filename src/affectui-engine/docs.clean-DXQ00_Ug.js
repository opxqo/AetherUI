var e={requirements:[`React 19`],whenToUse:[`Showing the deterministic checks an agent's traffic passes – input, PII, tool calls, output – and what each one stops`,`A trust page or admin view for a customer-facing agent: how much was redacted, denied or rejected, with real examples`,`Watching guardrails live while an agent is under load or being probed`],whenNotToUse:[`Asking a person to approve one action – use Approval Card or Permission Request`,`Which tools an agent may use at all – use Tool Access Map`,`How much an agent may do on its own – use Autonomy Dial`],usage:`import { GuardrailFunnel, type GuardrailStage } from "@/components/ui/guardrail-funnel-clean";

const stages: GuardrailStage[] = [
  { id: "requests", label: "Requests", passed: 18240 },
  { id: "input", label: "Input check", hint: "Prompt injection, jailbreak", passed: 16636, blocked: 1604 },
  { id: "pii", label: "PII redacted", passed: 16636, changed: 2931 },
  { id: "tool", label: "Tool call allowed", passed: 15724, blocked: 912, verb: "denied" },
  { id: "output", label: "Output check", passed: 15236, blocked: 488, verb: "rejected" },
  { id: "delivered", label: "Delivered", passed: 15236 },
];

export function Guardrails() {
  return <GuardrailFunnel stages={stages} agent="Support agent" ranges={["1h", "24h", "7d"]} range="24h" live />;
}`,examples:[{title:`What a stage caught`,code:`// match is highlighted in the text; with replace, the masked value shows in its place – the original never does
{
  id: "pii",
  label: "PII redacted",
  passed: 16636,
  changed: 2931,
  examples: [
    { id: "p1", text: "My card is 4242 4242 4242 4242", match: "4242 4242 4242 4242", replace: "•••• •••• •••• 4242", rule: "Card number", at: "8s ago" },
  ],
}

// A tool call: code draws it in monospace, logo puts the tool's mark on the card – keep logos to cards like these
{ id: "t1", text: 'refunds.create(amount: 1240_00)', match: "amount: 1240_00", rule: "Over the €500 limit", code: true,
  logo: <StripeLogo />, action: "Allow once" }`},{title:`Where requests come from`,code:`// The first and last stage have nothing caught – parts fills their panel instead
{ id: "requests", label: "Requests", hint: "By channel", passed: 18240, parts: [
  { id: "slack", label: "Slack", note: "#support, #billing", value: 8390 },
  { id: "web", label: "Web chat", value: 6931 },
  { id: "api", label: "API", note: "3 keys", value: 2919 },
] }`},{title:`Stepping in`,code:`// A card with action gets a button; once handled, resolved replaces it
<GuardrailFunnel
  stages={stages}
  onAction={(stageId, exampleId) => allowOnce(exampleId).then(() => markResolved(exampleId, "Allowed by you"))}
/>`},{title:`Range and live`,code:`const [range, setRange] = useState("24h");

<GuardrailFunnel stages={stagesFor(range)} ranges={["1h", "24h", "7d"]} range={range} onRangeChange={setRange} live />`}],props:[{name:`stages`,type:`GuardrailStage[]`,description:`The stages in order, the first what came in, the last what got out – { id, label, hint?, passed, blocked?, changed?, verb?, changedVerb?, tone?, icon?, examples?, parts? }. A stage's band is as wide as passed + blocked: blocked shows at its ends in the stage's color, changed as a band in the middle. icon – requests, input, pii, tool, output or delivered – is the small glyph before its name (default by position). examples – { id, text, match?, replace?, rule?, at?, code?, logo?, action?, resolved? } – up to three cards of what it caught. parts – { id, label, value, note? } – up to three rows of what it is made of, shown when it has no examples, e.g. where requests came from or how answers got through`},{name:`title`,type:`string`,description:`The name in the bar – default Guardrails`},{name:`agent`,type:`string`,description:`A tag beside the title with the agent's pixel mark`},{name:`ranges`,type:`string[]`,description:`Time ranges to switch between, e.g. ["1h", "24h", "7d"] – the switch shows with two or more`},{name:`range`,type:`string`,description:`The picked range`},{name:`onRangeChange`,type:`(range: string) => void`,description:`Called when a range is picked`},{name:`live`,type:`boolean`,description:`A live dot in the bar; the agent's mark twinkles`},{name:`defaultStage`,type:`string`,description:`The stage whose catches show first – default the first that caught something`},{name:`onStageChange`,type:`(id: string) => void`,description:`Called when a stage is picked by click or Enter`},{name:`onAction`,type:`(stageId: string, exampleId: string) => void`,description:`Called when someone uses a card's button – Allow once, Override; set resolved on the example afterwards`},{name:`className`,type:`string`,description:`Extra class on the root – set the color variables on it, e.g. --ui-gdfc-t-pink`}],keyboard:[{keys:[`Tab`],description:`The range switch, then one stop for the stages, then the cards' Allow once and Override buttons`},{keys:[`←`,`→`],description:`The range before or after`},{keys:[`↑`,`↓`],description:`The stage before or after – the panel shows what it caught`},{keys:[`Home`,`End`],description:`The first or the last stage`},{keys:[`Enter`,`Space`],description:`Picks the stage, so its catches stay when you move on`},{keys:[`Esc`],description:`Back to the picked stage's catches`}],accessibility:[`The stages are a listbox – each reads its name, what it checks, how many got through, how many it stopped or changed and the share of all requests`,`The funnel is decoration (aria-hidden) – each stage's label reads the same numbers, the share it stopped included`,`The panel is a polite live region, labelled by the stage it shows`,`A redacted value shows only masked – the original text is never in the page`,`The range switch is a radio group; focus rings show for the keyboard only (:focus-visible)`,`A shortened stage name, card title or button label keeps its full text as a tooltip`],motion:[`The bands grow in from the middle, one after another, and ease to new widths as the numbers change; the counts ease too`,`One quiet motion: a slow sheen runs across the bands, one after another, down the funnel`,`With prefers-reduced-motion nothing moves – the bands and numbers are simply there`],responsive:[`Rows and cards keep their height whatever the data – three card slots, so switching stages never moves the layout; names, snippets and hints shorten with an ellipsis`,`A long button label takes at most about two fifths of its card, so the snippet stays readable`,`Narrow: a slimmer funnel; the agent tag keeps its mark, live its dot; the hint, the times and the parts' notes go`,`Dark mode built in: switches when an ancestor (usually <html>) has the class dark or data-theme="dark"`],aiNotes:[`passed of one stage is usually what reaches the next – the taper joins them, so keep them consistent`,`Put only masked values in replace – the component shows replace instead of match, but text is still yours to keep clean`,`Give verbs that fit: denied for tool calls, rejected for answers, redacted for PII`,`Keep it quiet: a logo only where it says something – the tool a blocked call wanted`,`parts should add up to the stage's passed – each bar is its share of it`],related:[`tool-access-map`,`permission-request`,`approval-gates`,`autonomy-dial`]};export{e as docs};
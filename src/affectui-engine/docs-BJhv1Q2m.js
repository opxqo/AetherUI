var e={requirements:[`React 19`],whenToUse:[`Showing how long an agent thought about one answer, and what it spent that time on – searching, analyzing, coding, testing`,`Showing which models took part in one answer, how hard each one thought, what it did and what it cost`,`A small card above or below an answer that says where it came from, with the steps and sources one click away`],whenNotToUse:[`A live "thinking…" line while the answer streams – use Thinking State`,`Every span of a run with its nesting and timing – use Trace Waterfall`,`Where a run's money went, step by step – use Cost Waterfall`],usage:`import { ReasoningSummary, type ReasonStep, type ReasonModel } from "@/components/ui/reasoning-summary";

const steps: ReasonStep[] = [
  { id: "s1", kind: "search", label: "Searched the docs for rate limits", model: "opus", ms: 1800 },
  { id: "s2", kind: "analyze", label: "Compared the limits across three plans", model: "grok", ms: 2200 },
  { id: "s3", kind: "code", label: "Wrote a retry with backoff", model: "gpt", ms: 1600 },
  { id: "s4", kind: "test", label: "Ran it against the sandbox", model: "gpt", ms: 2600 },
];

const models: ReasonModel[] = [
  { id: "opus", name: "Claude Opus 5.5", logo: <ClaudeLogo />, effort: "medium", role: "Researching", provider: "Anthropic" },
  { id: "grok", name: "Grok 5", logo: <GrokLogo />, effort: "high", role: "Analyzing", provider: "xAI" },
  { id: "gpt", name: "GPT-5.5", logo: <OpenAILogo />, effort: "max", role: "Solving", provider: "OpenAI" },
];

export function Answer() {
  return <ReasoningSummary steps={steps} models={models} sources={sources} sourceCount={24} />;
}`,examples:[{title:`While it reasons`,code:`// Leave out ms on the running step – it counts on its own, and its segment grows with a sheen.
// The header says "Reasoning" with the time counting; the agent's mark twinkles; the working model's role shimmers.
<ReasoningSummary
  running
  estimate={11000}
  steps={[
    { id: "s1", kind: "search", label: "Searched the docs for rate limits", model: "opus", ms: 1800 },
    { id: "s2", kind: "analyze", label: "Comparing the limits across plans", model: "grok", running: true },
  ]}
  models={models}
/>`},{title:`Model details`,code:`// A click on a model opens its details under its row: a bar of its steps, then provider, steps, tokens and cost,
// and a line on why it was picked. Everything is optional – what's missing is left out.
{
  id: "gpt",
  name: "GPT-5.5",
  logo: <OpenAILogo />,
  effort: "max",
  role: "Solving",
  provider: "OpenAI",
  tokens: { input: 24100, output: 3900 },
  cost: 0.09,
  note: "Picked for writing and running code",
}`},{title:`Sources`,code:`// Pass a few with their logos for the stack and the list; sourceCount says how many there were in all.
// href makes the name a link, detail says what it took from it.
<ReasoningSummary
  steps={steps}
  sourceCount={24}
  sources={[
    { id: "gh", name: "GitHub", logo: <GitHubLogo />, detail: "11 issues · 3 PRs", href: "https://github.com/acme/api/issues" },
    { id: "no", name: "Notion", logo: <NotionLogo />, detail: "API limits" },
  ]}
/>`},{title:`Kinds of your own`,code:`// Eight are built in – search, analyze, code, test, plan, read, write, check – each with a palette color and icon.
// Add your own, or change a built-in one:
<ReasoningSummary
  steps={steps}
  kinds={{
    browse: { label: "Browse", color: "var(--aui-teal, #13b3a0)", icon: <GlobeIcon /> },
    search: { label: "Look up", color: "var(--aui-red, #f04438)" },
  }}
/>`}],props:[{name:`steps`,type:`ReasonStep[]`,description:`Every step in order – one bar segment each, as wide as its share of the time`},{name:`ReasonStep.kind / label`,type:`string / string`,description:`What kind of step it is – its color and icon – and what it did, shown in Steps`},{name:`ReasonStep.ms / running`,type:`number / boolean`,description:`How long it took; leave ms out on a running step and it counts on its own`},{name:`ReasonStep.model`,type:`string`,description:`The id of the model that did it – ties the step to its model for highlighting and details`},{name:`models`,type:`ReasonModel[]`,description:`One row each: logo, name, an effort meter, role and time; a click opens its details below`},{name:`ReasonModel.effort`,type:`"low" | "medium" | "high" | "max"`,description:`How hard it thought – four small bars, lit in the color of the kind it spent most time on`},{name:`ReasonModel.provider / tokens / cost / note`,type:`string / { input?, output? } / number / string`,description:`Its details: who makes it, what it read and wrote, what it cost in dollars, and why it was picked`},{name:`sources / sourceCount`,type:`ReasonSource[] / number`,description:`The stacked logos and the Sources list (name, detail, href); sourceCount when there were more than you pass`},{name:`running`,type:`boolean`,description:`Still reasoning – the header says "Reasoning", the mark twinkles, the bar leaves room to grow`},{name:`estimate`,type:`number`,description:`How long it will likely take (ms) – the grey track at the end of the bar shows what's probably left`},{name:`kinds`,type:`Record<string, { label, color, icon? }>`,description:`Names, colors and icons for kinds of your own, or to change the built-in ones`},{name:`agent`,type:`{ id, color? }`,description:`The agent behind it – its id picks its pixel mark, color tints it (blue by default)`},{name:`defaultOpen`,type:`boolean`,description:`Steps open from the start`},{name:`className`,type:`string`,description:`Extra class on the root – set the color variables on it`}],keyboard:[{keys:[`Tab`],description:`Four stops: the kinds, the models, Sources, Steps`},{keys:[`←`,`→`,`↑`,`↓`],description:`Walk the kinds (two columns) or the models – what belongs with the focused one lights up`},{keys:[`Home`,`End`],description:`The first, the last kind or model`},{keys:[`Enter`,`Space`],description:`Open or close a model's details, the Sources list or the Steps list`},{keys:[`Esc`],description:`Close whatever is open`}],accessibility:[`The bar is an image named with the time per kind; every segment has its step and time as a tooltip`,`Models, Sources and Steps are buttons with aria-expanded and point at what they open; each model is named with its role, time and effort`,`A polite live region says "Reasoned for 11s, 6 steps" once it's done`,`A focused kind or model lights up what belongs with it, as pointing does`,`Focus rings show for the keyboard only, in light and dark`,`Color never carries meaning alone: every kind has its name and icon, effort its word in the label`],motion:[`The running segment grows every frame with a light sheen sweeping along it; new segments open from the left`,`The agent's pixel mark twinkles in a diagonal wave while it reasons, and the label shimmers`,`The card grows smoothly when a new row of kinds comes in, and when details or lists open`,`Pointing at a kind, model or segment fades everything else back`,`Reduced motion turns it all off – things simply appear`],responsive:[`The classic style has a rounder card, pill-shaped bars and round icon tiles – the same behavior as the clean one`,`Fills its container's width; the kinds stay two columns, names end in … before times do`,`Long model names, roles, step labels and source details end in … with the full text on hover – the role gives way first, the time always stays`,`Below 340px of width the model's role steps aside so names keep their room; touch screens get bigger rows and buttons`,`Numbers read well at any size: 12,345 sources, 1.9M tokens, 2h 00m`,`Broken data holds: a time that isn't a number counts as 0, an unknown kind gets a grey square and its own name, a model or source without a logo shows its first letter, a step without a label shows its kind`,`Dark mode built in: switches when an ancestor (usually <html>) has the class dark or data-theme="dark"`],aiNotes:[`Give every step and model a stable id – a new step id grows in once`,`Keep labels short and in the past tense – "Searched the docs for rate limits" – and the running one in the present`,`Pass ms for finished steps; for the running one leave it out and set running`,`Set model on every step so highlighting and the model details add up`,`Pass only a few sources with logos and the full number as sourceCount`],related:[`thinking-state`,`trace-waterfall`,`cost-waterfall`,`model-picker`]};export{e as docs};
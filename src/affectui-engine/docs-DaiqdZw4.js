var e={requirements:[`React 19`],whenToUse:[`Showing how one request runs through a chain of small, typed model calls – extract, check, infer, route – and where it ends`,`Making the value each step hands on visible: it travels along the line to the next card and stays there`,`Showing what a run cost and how long it took, step by step and added up`],whenNotToUse:[`One decision with rules between it and the action – use Decision Loop`,`Pulling fields out of a document and pointing to their words – use Source Map`,`Sending requests to the agents that handle them – use Agent Router`],usage:`import { DecisionPipeline, type PipeRun, type PipeStep } from "@/components/ui/decision-pipeline";

const steps: PipeStep[] = [
  { id: "extract", label: "Extract", kind: "extract", ask: "Amount and plan" },
  { id: "check", label: "Check", kind: "check", ask: "Charged twice?" },
  { id: "infer", label: "Infer", kind: "infer", ask: "In refund policy?" },
  { id: "route", label: "Route", kind: "route", ask: "Where to send it?" },
];

const runs: PipeRun[] = [
  {
    id: "r1",
    source: { name: "Intercom", logo: <IntercomLogo /> },
    title: "Charged twice for my plan",
    text: "Hi, I see two charges of $38 on my card from this morning.",
    results: {
      extract: { value: "$38 · Pro", wire: "amount: 38", ms: 0.42, cost: 0.00002 },
      check: { value: "true", score: 0.97, ms: 0.31, cost: 0.00001 },
      infer: { value: "true", score: 0.92, ms: 0.38, cost: 0.00002 },
      route: { value: "refund", score: 0.94, wire: '"refund"', ms: 0.29, cost: 0.00001 },
    },
    action: { label: "Refund $38", via: "Stripe", logo: <StripeLogo />, status: "Refunded" },
  },
];

export function Pipeline() {
  return <DecisionPipeline steps={steps} runs={runs} />;
}`,examples:[{title:`What goes on the line`,code:`// wire is what the next step gets, written as code; leave it out and the value goes on.
// A step that found nothing (missing) hands on null
extract: { value: "$38 · Pro", wire: "amount: 38", ms: 0.42, cost: 0.00002 },
extract: { value: "Not in input", missing: true, ms: 0.4, cost: 0.00002 }, // → null`},{title:`A question per run`,code:`// The step's ask is the default; a run can ask its own
check: { ask: "Export empty?", value: "true", score: 0.91, ms: 0.33, cost: 0.00001 },`},{title:`Ending with a person`,code:`// The action card shows the person mark and an amber status
action: { label: "Human review", via: "Support team", person: true, status: "Waiting for a person" }`},{title:`Skipped steps`,code:`// A run without a result for a step shows it as Skipped – the line hands on a dash
results: { extract: { value: "Not in input", missing: true, ms: 0.2, cost: 0.00001 } }`}],props:[{name:`steps`,type:`PipeStep[]`,description:`{ id, label, kind, ask? } – kind (extract, check, infer, route or your own) picks the icon and the line under the name`},{name:`runs`,type:`PipeRun[]`,description:`{ id, title, text?, source?, results, action } – played one after another`},{name:`runs[].results`,type:`Record<string, PipeResult>`,description:`Per step id: { value, score?, wire?, missing?, ask?, ms, cost } – ms in milliseconds, cost in dollars`},{name:`runs[].action`,type:`{ label, status, via?, logo?, person? }`,description:`Where the run ends – an action with its logo, or a person`},{name:`autoPlay`,type:`boolean`,description:`Plays the runs one after another – on by default; reduced motion shows each one finished`},{name:`className`,type:`string`,description:`An extra class on the root`}],accessibility:[`Each step and the action is a button – Enter opens a small tray with what came in and what went on, Esc or a click outside closes it`,`Pause stops the runs; paused, Previous and Next sit right after it in the Tab order`,`Every step says whether it is waiting, working, done or skipped`,`Once a run is done it's announced – "Charged twice for my plan: Refund $38, Refunded – 4 calls in 1.40 ms for $0.00006"`,`A focus ring shows only for the keyboard`],motion:[`The card at work fills softly with blue, in from where its line comes in; its answer, time and cost blur in with a tick`,`A light runs along the line to the next card and the value it hands on pops up on the line and stays`,`Paused, a slim gray tray grows out of the input card with the arrows; a click on a card grows one out of it too – above in the top row, below in the bottom one`,`A run waits while a tray is open; reduced motion shows each run finished and keeps it still`,`The classic style has rounder cards – each a gray tray with white cards on it, the trays that grow out of them white –, pill-shaped tags and firmer type – the same behavior as the clean one`],responsive:[`Fills its container's width, three cards a row; below 720px the cards stack with straight lines between them and the values beside the lines`,`Stacked, a card's tray opens below it and pushes the next cards down`,`Long names, questions and values end in …; times read 0.31 ms, 12.5 s or 2.1 min, costs $0.00002 or $1,284.50`,`Dark mode built in: switches when an ancestor (usually <html>) has the class dark or data-theme="dark"`],aiNotes:[`Keep wire short – it sits on a line between two cards; the card itself shows the full value`,`Ask each step one question in plain words; its answer is a typed value`,`Leave a step out of results when the run didn't need it, so it shows as Skipped`],related:[`decision-loop`,`source-map`,`agent-router`]};export{e as docs};
var e={requirements:[`React 19`],whenToUse:[`An agent run where it matters when each agent worked, how long, and where it waited`,`Finding where a run loses time – long tool calls, agents sitting idle, the run waiting on you`,`A live view of a multi-agent run next to its chat or log`],whenNotToUse:[`Who said what to whom, in order – use Agent Sequence`,`Spans of one trace with their nesting – use Trace Waterfall`,`Agents working side by side on separate tasks – use Agent Lanes`],usage:`import { AgentTiming, type TimingParticipant, type TimingSegment, type TimingHandoff } from "@/components/ui/agent-timing-clean";

const participants: TimingParticipant[] = [
  { id: "you", name: "You", kind: "person" },
  { id: "lead", name: "Lead" },
  { id: "coder", name: "Coder" },
];

const segments: TimingSegment[] = [
  { who: "lead", state: "thinking", start: 0.5, end: 4, label: "Planning the fix" },
  { who: "lead", state: "tool", start: 4, end: 8, label: "search_code" },
  { who: "coder", state: "tool", start: 9, label: "edit_file" }, // no end – still running
];

const handoffs: TimingHandoff[] = [
  { from: "you", to: "lead", at: 0.2, label: "Fix the cart total bug" },
  { from: "lead", to: "coder", at: 8.6, label: "Fix rounding in cart.ts" },
];

export function Run({ now }: { now: number }) {
  return <AgentTiming title="Fix the cart total" participants={participants} segments={segments} handoffs={handoffs} now={now} />;
}`,examples:[{title:`Follow a live run`,code:`// Seconds since the run started, about every frame – the now line and the running steps follow
const [now, setNow] = useState(0);
useEffect(() => {
  let frame = 0;
  const tick = () => {
    setNow((Date.now() - startedAt) / 1000);
    frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(frame);
}, [startedAt]);

// A step starts without an end and gets one when it's over
agent.on("tool:start", ({ agentId, tool }) => setSegments((s) => [...s, { id: tool.id, who: agentId, state: "tool", start: now, label: tool.name }]));
agent.on("tool:end", ({ tool }) => setSegments((s) => s.map((x) => (x.id === tool.id ? { ...x, end: now } : x))));`},{title:`A finished run`,code:`// No now: no now line, nothing running – the axis fits the run
<AgentTiming participants={participants} segments={segments} handoffs={handoffs} />`}],props:[{name:`participants`,type:`TimingParticipant[]`,description:`The rows – { id, name, kind?, color? }. person is the full pixel mark in ink; agents their own mark, the first blue, the others the palette`},{name:`segments`,type:`TimingSegment[]`,description:`What each one did – { who, state, start, end?, label?, id? } in seconds from the start. thinking is a low step, tool a high one with its name, waiting a dashed amber step. No end: it still runs and reaches to now`},{name:`handoffs`,type:`TimingHandoff[]`,description:`Hand-offs – { from, to, at, label?, id? }. A thin arrow from one row to the other, drawn in as now passes it`},{name:`now`,type:`number`,description:`Seconds since the run started – the now line; steps without an end grow to it. Leave it out for a finished run`},{name:`duration`,type:`number`,description:`Seconds the axis shows – by default the run's length with a little room`},{name:`title`,type:`string`,description:`The run's name in the bar`},{name:`className`,type:`string`,description:`Extra class on the root – set the color variables on it, e.g. --ui-atgc-gutter`}],keyboard:[{keys:[`Tab`],description:`One stop for the diagram`},{keys:[`←`,`→`],description:`The step before or after in the same row – each shows its card`},{keys:[`↑`,`↓`],description:`The nearest step in the row above or below`},{keys:[`Home`,`End`],description:`The row's first or last step`},{keys:[`Esc`],description:`Hides the card`}],accessibility:[`Steps and hand-offs are a list; each reads who, what, when and how long – "Coder, tool call, edit_file, from 0:17 for 5.5s"`,`Waiting on you shows as words in the bar, not only as amber`,`Every step names itself inside when there is room – the tool, what it thinks about, "Waiting on you"`,`Focus rings show for the keyboard only (:focus-visible)`],motion:[`A new step glides up or down to its level, and back to the baseline when it ends; a running step grows to the now line and ends in a softly pulsing dot`,`A hand-off – a dashed line straight to the other row – draws itself as now passes it, then a small white dot appears where it lands`,`Every part is worked out from now, so it stays right however often it renders`,`With prefers-reduced-motion the pulse and the twinkle stop; the steps still follow now`],responsive:[`The time axis fits the width – a tick about every 90px, in seconds, minutes or hours`,`Narrow: the names and what they do become their pixel marks, the counts go under the title`,`Dark mode built in: switches when an ancestor (usually <html>) has the class dark or data-theme="dark"`],aiNotes:[`Use seconds from the start of the run for start, end, at and now`,`Leave end out while a step runs, and set it when it's over – don't move start`,`Give steps stable ids when they can start at the same second – the default id is who and start`],related:[`agent-sequence`,`trace-waterfall`,`agent-lanes`,`agent-handoff`]};export{e as docs};
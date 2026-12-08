var e={requirements:[`React 19`],whenToUse:[`Showing an agent run that failed, was rewound to a checkpoint and tried again from there – as often as it took`,`Making clear what a rewind throws away: the old future turns gray, its context is dropped, the retry starts from the checkpoint`,`Explaining checkpoints and retries in an agent product, or reviewing why a run needed three attempts`],whenNotToUse:[`Sub-agents working side by side and joining back – use Agent Branches`,`A list of saved checkpoints to pick one and restore – use Agent Checkpoints`,`Several attempts at the same task run in parallel and compared – use Parallel Attempts`],usage:`import { RewindBranches, type RewindBranch } from "@/components/ui/rewind-branches";

const branches: RewindBranch[] = [
  {
    id: "main",
    name: "Attempt 1",
    tasks: [
      { id: "read", label: "Read schema", start: 0, end: 6, tokens: 18000 },
      { id: "write", label: "Write migration", start: 6, end: 14, tokens: 12000 },
      { id: "drop", label: "Drop old table", start: 14, end: 20, failed: true, tokens: 7000 },
    ],
    checkpoints: [{ id: "written", at: 14, label: "Migration written" }],
    result: { ok: false, label: "12 tests fail" },
  },
  {
    id: "retry",
    name: "Attempt 2",
    parent: "main",
    checkpoint: "written",
    tasks: [
      { id: "backfill", label: "Add backfill", start: 14, end: 21, tokens: 8000 },
      { id: "test", label: "Run tests", start: 21, end: 26, tokens: 12000 },
    ],
    result: { ok: true, label: "Tests pass" },
  },
];

export function Migration() {
  return <RewindBranches title="Migrate billing to Stripe v2" branches={branches} agentId="migrator" />;
}`,examples:[{title:`Rewinding further back`,code:`// parent and checkpoint say where a retry starts – any checkpoint of any earlier attempt.
// Everything after it on the attempts in between turns gray when the playhead sweeps back
{ id: "fresh", name: "Attempt 4", parent: "main", checkpoint: "schema", tasks }`},{title:`Context`,code:`// tokens on a task come into the context as it runs; a retry starts with the context restored from its checkpoint
// plus base – what it's told about the failure
{ id: "retry", name: "Attempt 2", parent: "main", checkpoint: "written", base: 2500, tasks }
<RewindBranches {...props} contextLimit={128000} />`},{title:`A still picture`,code:`// Shows how it ended – every attempt, the gray old futures and the context bars
<RewindBranches {...props} autoPlay={false} />`}],props:[{name:`title`,type:`string`,description:`The run's name, in the bar`},{name:`branches`,type:`RewindBranch[]`,description:`{ id, name, parent?, checkpoint?, tasks, checkpoints?, result?, tone?, base? } – in the order they ran; the first is the run itself, every other one a rewind`},{name:`tasks`,type:`RewindTask[]`,description:`{ id, label, start, end, failed?, tool?, tokens? } – seconds on the run's clock; a retry carries on from its checkpoint's time`},{name:`checkpoints`,type:`RewindCheckpoint[]`,description:`{ id, at, label } – where the run was saved; a retry names one with checkpoint`},{name:`result`,type:`{ ok: boolean; label: string }`,description:`How an attempt ended – a small red or green tag after its last task`},{name:`agentId`,type:`string`,description:`The agent that runs it – its pixel mark is drawn from it`},{name:`contextLimit`,type:`number`,description:`The context window in tokens – 200k by default`},{name:`speed`,type:`number`,description:`How much faster than real time it plays – 5 by default`},{name:`autoPlay`,type:`boolean`,description:`Plays the run, the rewinds and the retries again and again – on by default; off, or with reduced motion, it shows the end`},{name:`className`,type:`string`,description:`An extra class on the root`}],keyboard:[{keys:[`Tab`],description:`Pause or Play, then each attempt's name that's on the card`}],accessibility:[`Every attempt's name is a button – focusing it lights the attempt and those it came from, like pointing at it; its label says where it started from and how it ended`,`Each context bar is labelled with its tokens, what was restored from the checkpoint and what a rewind dropped`,`A polite live region announces each rewind and how the run ended`,`A focus ring shows only for the keyboard`,`The run reads left to right in any page; names and labels keep their own direction`],motion:[`The running task grows with the playhead and shimmers, the agent's mark twinkles, the context bar fills`,`On a failure the playhead turns amber and sweeps back to the checkpoint, which shimmers and shows its name; what came after it turns gray and dashed, and its part of the context bar gray`,`The retry steps down from the checkpoint with a rounded corner and a spark, then runs on in its own colour`,`At the end it holds, fades and plays again; reduced motion shows the end at once`],responsive:[`Fills its container's width; one lane per attempt, so the card is as tall as the attempts`,`Below 560px the names step back to the agent's mark and the blocks lose their labels`,`Long names and labels end in …, the full text on hover; tokens read 2k, 119k or 1.3M`,`Dark mode built in: switches when an ancestor (usually <html>) has the class dark or data-theme="dark"`,`The classic style puts it all in one soft gray tray – the bar on top, the lanes on a white card, the context bars below – with pill-shaped tags and firmer type; the same behavior as the clean one`],aiNotes:[`Put the attempts in the order they ran and give every retry its parent and checkpoint`,`Keep task labels short – a block is only as wide as the time it took`,`Save a checkpoint where a retry really could start again – after a step that worked`],related:[`agent-branches`,`agent-checkpoints`,`parallel-attempts`,`run-controls`]};export{e as docs};
var e={requirements:[`React 19`],whenToUse:[`Browsing a multi-agent run the way people browse files – every agent a folder, its subagents inside, every tool call a document`,`Looking back at what each agent did: open a document and Quick Look shows what the tool was sent and what came back`,`A run people want to arrange and act on themselves – drag folders where they like them, pause, restart or retry from a right-click`],whenNotToUse:[`Who does what when, and where work is handed over – use Handoff Swimlanes or Agent Metro Map`,`The hierarchy at a glance, all at once – use Agent Tree or Agent Org Chart`,`Every message and tool call in time order – use Agent Sequence or Trace Waterfall`],usage:`import { AgentFinder, type FinderAgent } from "@/components/ui/agent-finder";

const agents: FinderAgent[] = [
  {
    id: "planner", name: "Planner", status: "running", progress: 0.6,
    model: "Claude Opus 5.5", logo: <ClaudeLogo />, task: "Ship v2.4", tokens: 48210, cost: 1.42, updated: "Now",
    children: [
      {
        id: "researcher", name: "Researcher", status: "done", model: "Claude Sonnet 5.5", logo: <ClaudeLogo />,
        files: [
          {
            id: "search", name: "search_code.json", logo: <GitHubLogo />, tool: "github.search_code",
            size: "18 KB", duration: "1.2 s", updated: "Today, 09:04",
            request: '{ "q": "round( path:billing/" }', response: '{ "total_count": 14 }',
          },
        ],
      },
    ],
  },
];

export function Run() {
  return <AgentFinder title="Launch v2.4" subtitle="Started today, 08:52" agents={agents} />;
}`,examples:[{title:`Live`,code:`// Pass the run as it changes – a running agent's mark twinkles and its progress bar grows;
// without progress the bar shimmers. Keep a parent behind the subagents it waits for
<AgentFinder title={run.name} subtitle={run.started} agents={run.agents} />`},{title:`Tool calls as documents`,code:`// One document per call: the extension sets the label on the page (PDF, JSON, LOG …),
// logo the app on it; failed: true gives it a red tag and an Error block in Quick Look
files: [
  { id: "c1", name: "staging-login.log", logo: <GlobeIcon />, tool: "browser.open", failed: true,
    request: "GET https://staging.example.com/invoices", response: "401 Unauthorized" },
]`},{title:`The right-click menu`,code:`// Open, Get Info, Quick Look and the copy items work on their own;
// pause, start, restart, duplicate, retry and remove are yours to carry out
<AgentFinder
  agents={agents}
  onAction={(action, agent, file) => {
    if (action === "pause") api.pause(agent.id);
    if (action === "retry" && file) api.retry(agent.id, file.id);
  }}
/>`},{title:`Keep where icons were put`,code:`// Called after every drag or ⌥-arrow – store it to bring the arrangement back later
<AgentFinder agents={agents} onArrange={(positions, folder) => save(folder?.id ?? "top", positions)} />`}],props:[{name:`agents`,type:`FinderAgent[]`,description:`The top folder's contents – { id, name, status?, model?, logo?, task?, tokens?, cost?, updated?, progress?, children?, files? }`},{name:`status`,type:`"running" | "waiting" | "failed" | "done" | "idle"`,description:`The agent's Finder tag – blue, orange, red, green; idle has none`},{name:`progress`,type:`number`,description:`0–1 – the bar under a running agent's folder; without it the bar shimmers`},{name:`children / files`,type:`FinderAgent[] / FinderFile[]`,description:`The folder's contents – subagents first, then documents, like Finder sorting folders on top`},{name:`FinderFile`,type:`object`,description:`{ id, name, type?, logo?, tool?, detail?, size?, duration?, updated?, failed?, request?, response? } – type defaults to the name's extension`},{name:`title / subtitle`,type:`string`,description:`The top folder's name, and a line under it – when the run started, how long it took`},{name:`defaultView`,type:`"icons" | "list"`,description:`Icons by default`},{name:`onOpen / onOpenFile`,type:`(agent) => void / (file, agent) => void`,description:`An agent's folder or a document opened – with a double-click, Enter or the menu`},{name:`onSelect`,type:`(agent | null, file?) => void`,description:`The selection changed – an agent, or a document and the agent it belongs to`},{name:`onAction`,type:`(action, agent, file?) => void`,description:`Something picked in the right-click menu – open, info, quick-look, pause, start, restart, duplicate, copy-id, retry, copy-request, copy-response, remove`},{name:`onArrange`,type:`(positions, folder | null) => void`,description:`Icons moved in a folder – where every icon in it now sits, { x, y } in pixels`},{name:`className`,type:`string`,description:`An extra class on the root`}],accessibility:[`The icon view is a listbox and the list a treegrid – one item is in the tab order, the arrows move between them`,`In the icon view the arrows go to the nearest icon in that direction, wherever the icons were put; Home and End go to the first and last in reading order`,`Enter opens a folder or a document, Space opens Quick Look, ⌘↑ or Backspace goes up, ⌘[ and ⌘] go back and forward; → and ← open and close folders in the list`,`⌥ and an arrow move the selected icon by one place – the keyboard's way to drag`,`Shift F10 or the menu key opens the right-click menu; a long press does on a touch screen. The menu moves with the arrows, Home, End and first letters; Esc closes it and focus goes back`,`Every item reads as its name, its status and what it holds – "Writer, Waiting, 2 subagents, 1 document" or "staging-login.log, Log file, failed"`,`Quick Look and Get Info are dialogs that keep focus inside and give it back when they close`,`A focus ring shows only for the keyboard`],motion:[`Icons pop in one after another when a folder opens`,`A running agent's pixel mark twinkles in a diagonal wave and its progress bar grows smoothly`,`A dragged icon follows the pointer and stays exactly where it's let go; icons that make room glide`,`Quick Look and the menu scale in, Get Info slides up`,`Reduced motion turns all of it off`,`The classic style has a rounder window with a hairline border, pill-shaped view switch, search and menu rows and firmer type – the same behavior as the clean one`],responsive:[`Fills its container's width; the preview shows from 800px – narrower, Get Info opens it as a sheet`,`The list drops the model column first, then the tokens, so names keep their room`,`On a phone the icons sit three to a row; touch long-press opens the menu`,`Icons put somewhere stay there; when the window gets narrower they move in so none falls off the edge`,`Long names wrap to two lines under an icon and end in … in the list; big token counts shorten to 2.4B there and show in full in the preview`,`Dark mode built in: switches when an ancestor (usually <html>) has the class dark or data-theme="dark"`],aiNotes:[`Build the tree from the run: each agent with its subagents as children and one file per tool call`,`Name files with an extension that fits what the call returned – .json for API results, .log for shell output, .pdf or .md for pages`,`Keep request and response short and readable – they're shown as they are in Quick Look`,`A parent can't be further along than a subagent it waits for – keep its status and progress behind`],related:[`agent-tree`,`agent-org-chart`,`trace-waterfall`,`agent-sequence`]};export{e as docs};
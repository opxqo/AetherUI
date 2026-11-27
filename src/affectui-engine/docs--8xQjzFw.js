var e={requirements:[`React 19`],whenToUse:[`A multi-agent run where every agent should stay in view – who works right now, who rests, who hands what to whom`,`A dashboard or side panel that shows, per agent, what it's doing, how full its context is and what it was handed last`,`Watching several projects' crews from one place – switch between them and step in where an agent needs you`],whenNotToUse:[`Agents that come and go, with cost, time and approvals per card – use Agent Tree`,`One agent's steps – use Agent Trail`,`A full conversation between agents – use Collaboration Stream`],usage:`import { useState } from "react";
import { AgentCrew, type CrewAgent, type CrewHandoff } from "@/components/ui/agent-crew";

const root: CrewAgent = {
  id: "lead",
  name: "Lead",
  model: "Claude Opus",
  status: "active",
  activity: "Assigning the patch",
  context: 0.29,
  contextLimit: 200_000,
  children: [
    { id: "research", name: "Researcher", status: "done", activity: "Found the cause", context: 0.52 },
    {
      id: "coder",
      name: "Coder",
      status: "active",
      activity: "Editing cart.ts",
      context: 0.38,
      last: { from: "Lead", text: "Guard empty carts" },
      children: [{ id: "lint", name: "Linter", status: "idle", activity: "Idle" }],
    },
  ],
};

export function Crew() {
  const [handoffs, setHandoffs] = useState<CrewHandoff[]>([]);
  return <AgentCrew title="Fix the checkout crash" root={root} handoffs={handoffs} />;
}`,examples:[{title:`Stream handoffs from your orchestrator`,code:`// Each new id runs a light from one agent to the other, and the card it reaches lights up
agent.on("handoff", ({ id, from, to, task }) =>
  setHandoffs((list) => [...list, { id, from, to, label: task }]),
);`},{title:`Switch between projects`,code:`const [project, setProject] = useState("checkout");

<AgentCrew
  root={crews[project]}
  handoffs={handoffs[project]}
  projects={[
    { id: "checkout", name: "Fix the checkout crash", working: 3 },
    { id: "launch", name: "Write the launch post", needsYou: 1 },
    { id: "migrate", name: "Migrate to Postgres 17", working: 2 },
  ]}
  project={project}
  onProjectChange={setProject}
/>`},{title:`Steer the agents`,code:`<AgentCrew
  root={root}
  onSteer={(agent, action, message) => {
    // "pause" | "resume" | "stop" | "retry" | "message" | "approve" | "decline"
    orchestrator.send(agent.id, action, message);
  }}
/>`},{title:`Details on a click`,code:`{
  id: "coder",
  name: "Coder",
  status: "active",
  task: "Guard empty carts in cart.ts, add tests and open a pull request",
  model: "Claude Sonnet",
  modelLogo: <ClaudeLogo />,
  started: Date.now() - 42_000,
  cost: 0.52,
  tools: [{ logo: <GitHubLogo />, name: "GitHub" }, { logo: <VercelLogo />, name: "Vercel" }],
}`}],props:[{name:`root`,type:`CrewAgent`,description:`The lead – its children sit side by side below it, their children hang under them as smaller cards`},{name:`CrewAgent.status`,type:`"active" | "idle" | "paused" | "waiting" | "done" | "failed"`,description:`active twinkles its pixel mark and shimmers its line; idle, paused and done rest; waiting and failed show their color – every card stays fully visible`},{name:`CrewAgent.activity`,type:`string`,description:`One line – what it's doing, or resting, what it did last`},{name:`CrewAgent.context / contextLimit`,type:`number / number`,description:`How full its context window is (0–1), as a thin bar in the agent's color – orange from 80%, red from 95% – and its size in tokens for "136k / 200k"`},{name:`CrewAgent.model / tools / last`,type:`string / { logo, name }[] / { from, text }`,description:`The model under its name, the tools as small tiles (by name in the details) and the last thing it was handed`},{name:`CrewAgent.task / modelLogo / started / ended / cost`,type:`string / ReactNode / number / number / number`,description:`In the details a click opens, as wide as the card: what it was asked, its model with the maker's logo, its usage (time – counting while it works – cost and tokens), its tools by name and the last thing it was handed`},{name:`CrewAgent.logo`,type:`ReactNode`,description:`A mark instead of its pixel pattern`},{name:`handoffs`,type:`{ id, from, to, label? }[]`,description:`Each new id runs a light along the connectors – through the agents between them – and the card it reaches lights up: a Gradient Floor in that agent's color rises from the edge it came in by and fades. The ones there on mount don't run`},{name:`title`,type:`string`,description:`The header's name, with how many agents work, need you and how many there are`},{name:`projects / project / onProjectChange`,type:`{ id, name, working?, needsYou? }[] / string / (id) => void`,description:`A project switcher takes the title's place, top left – each project with how many of its agents work or need you. Pass the chosen project's crew as root: its cards rise in and the connectors draw themselves`},{name:`onSteer`,type:`(agent, action, message?) => void`,description:`Adds steering to the details: Message (a short instruction) always, Pause and Stop while it works, Resume when paused, Approve / Decline when it needs you, Retry when it failed – update the agent from your data`},{name:`onSelect`,type:`(agent) => void`,description:`A click or Enter on a card – its details open as well`},{name:`formatCost`,type:`(amount) => string`,default:`dollars`,description:`Formats the cost in the details – "$0.52", "<$0.01"`},{name:`className`,type:`string`,description:`Extra class on the root – set the color variables on it`}],keyboard:[{keys:[`Tab`],description:`Moves into the crew – one stop for all cards – then to the project switcher`},{keys:[`←`,`→`,`↑`,`↓`],description:`Walks the cards`},{keys:[`Home`,`End`],description:`The lead, the last card`},{keys:[`Enter`,`Space`],description:`Opens or closes the card's details`},{keys:[`Esc`],description:`Closes the message field, then the details – focus goes back to the card`},{keys:[`↑`,`↓`,`Enter`],description:`In the project switcher: picks a project; Esc closes it`}],accessibility:[`A tree; every card is named with its status, activity and context – "Coder: Working, Editing cart.ts, context 38%" – and says it opens a dialog`,`The details are a dialog named after the agent; its close button, the steering buttons and the message field are reachable by Tab`,`The project switcher is a button with a listbox; the current project is marked as selected`,`A polite live region reads each handoff and each steering action – "Lead handed to Coder: Guard empty carts", "Paused Coder"`,`Focus rings show for the keyboard only, in light and dark; the message field firms its edge instead of a ring`],motion:[`A handoff runs as a short light along the connectors in the parent's color, hop by hop – clear in the middle, fading to nothing at both ends`,`The card it reaches lights up with a Gradient Floor in its agent's color: full at the edge the light came in by, rising across the card while it fades`,`Working agents' pixel marks twinkle in a wave and their line shimmers; context bars fill smoothly`,`A new project's cards rise in and its connectors draw themselves; the details pop in under the card, or above it where the crew ends`,`Reduced motion turns it all off – handoffs only update the cards`],responsive:[`Every agent is a white card on a soft gray tray, like the rest of the library – its tools and last handoff sit on the tray below the card`,`Wide: sub-agents side by side under the lead; narrow: every level indented, the cards as wide as there's room`,`Rows are fixed, so a changing activity or context never moves a card or a connector`,`The details float in the top layer, as wide as their card – they never push the page or get cut off, stay inside the crew where they fit and follow the card on scroll`,`Long names, activities, tasks and messages end in … with the full text on hover`,`More than four tools show three tiles and "+N"; a long sender in the last handoff gives way to the message`,`Broken numbers from an API hold: a context of NaN, below 0 or above 1 is kept in 0–100%, a NaN cost is left out, a start in the future reads 0s, and times past a day read "3d 0h"`,`Touch screens get bigger buttons, close button and project rows to tap; on phones the switcher's list uses the width there is`,`Dark mode built in: switches when an ancestor (usually <html>) has the class dark or data-theme="dark"`],aiNotes:[`Give every agent and handoff a stable id – handoffs run once per id`,`Keep activity short and in the present – "Editing cart.ts"`,`Three sub-agents fit side by side in 760px; more switch to the indented layout`,`Each sub-agent takes the next color of the palette and its helpers keep it – the connectors from it, its light and its Gradient Floor use that color; the lead is --ui-acr-blue, the rest of the colors are --ui-acr-* variables on the root`,`onSteer only reports what was asked – change the agent's status in your data (e.g. to "paused") and pass the new root`],related:[`agent-tree`,`agent-trail`,`agent-steering`,`collaboration-stream`]};export{e as docs};
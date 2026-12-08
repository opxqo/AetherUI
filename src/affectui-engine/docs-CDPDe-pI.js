var e={requirements:[`React 19`],whenToUse:[`A small spot that shows what your agents are on right now – one issue at a time, going on by itself`,`A dashboard corner, a sidebar or a landing page where a full list would be too much and a single card says enough`,`Work of any kind side by side – fixes, features, upgrades, docs – each with its pull request or branch, priority and the agent on it`],whenNotToUse:[`Going through every issue, sorting or filtering them – use Agent Inbox or a list`,`Issues waiting for a person to approve or reject – use Approval Gates`,`What an agent did step by step – use Agent Sequence or Trace Waterfall`],usage:`import { AgentIssueStack, type AgentIssue } from "@/components/ui/agent-issue-stack";

const issues: AgentIssue[] = [
  {
    id: "auth",
    ref: { kind: "pr", label: "#412" },
    icon: <KeyIcon />, color: "#EE3E9E", time: "4 min ago",
    title: "Fix sign-up after the auth key rotation",
    text: "New accounts failed to create sessions once the signing key rotated. Triage found the cause and is testing the fix.",
    priority: "high", users: 78,
    owner: { id: "triage", name: "Triage", working: true },
  },
  {
    id: "csv",
    ref: { kind: "branch", label: "feat/csv-export" },
    icon: <CardIcon />, color: "#F28A2E", time: "18 min ago",
    title: "Add CSV export to the billing page",
    priority: "medium", diff: { add: 214, del: 12 },
    owner: { id: "coder", name: "Coder", color: "rgba(166, 81, 240, 0.85)", working: true },
  },
];

export function Issues() {
  return <AgentIssueStack issues={issues} label="Issues the agents found" />;
}`,examples:[{title:`Cycle`,code:`// The next issue waits above as a strip and opens into the card,
// the open one folds into the strip below
<AgentIssueStack variant="cycle" issues={issues} />`},{title:`Slower, or only by hand`,code:`// Each issue stays 6 seconds in front
<AgentIssueStack issues={issues} interval={6000} />

// Never goes on by itself – click, swipe, the arrows or the buttons
<AgentIssueStack issues={issues} autoPlay={false} />`},{title:`Where the work lives`,code:`// An open pull request, a merge or a branch – the label is shown as given
ref: { kind: "pr", label: "#415" }
ref: { kind: "merged", label: "#405" }
ref: { kind: "branch", label: "fix/tool-backoff" }`},{title:`Follow the issue in front`,code:`<AgentIssueStack issues={issues} onChange={(issue) => setActive(issue.id)} />`}],props:[{name:`issues`,type:`AgentIssue[]`,description:`{ id, title, text?, icon?, color?, ref?, time?, priority?, users?, diff?, owner? } – in the order they come up`},{name:`variant`,type:`"stack" | "cycle"`,description:`Stack – the cards behind peek out like toasts; cycle – strips above and below the open card. Stack by default`},{name:`autoPlay`,type:`boolean`,description:`Goes on to the next issue by itself – on by default; hover, focus, a hidden tab and reduced motion pause it`},{name:`interval`,type:`number`,description:`How long each issue stays in front, in ms – 3200 by default, never under 1200`},{name:`label`,type:`string`,description:`The name screen readers give the carousel – "Issues" by default`},{name:`onChange`,type:`(issue, index) => void`,description:`The issue in front changed – by itself or by the user`},{name:`icon / color`,type:`ReactNode / string`,description:`A small glyph for the kind of work and the tint of its tile – the icon's own color works best`},{name:`ref`,type:`{ kind: "pr" | "merged" | "branch"; label: string }`,description:`Where the work lives, with its icon – shown next to the tile and on the strip`},{name:`priority`,type:`"urgent" | "high" | "medium" | "low"`,description:`Signal bars – one, two or three lit; urgent lights all three in red-orange. Medium by default`},{name:`users / diff`,type:`number / { add, del }`,description:`How many users it touches, or the size of the change – big numbers shorten to 12.4K`},{name:`owner`,type:`{ id, name, color?, working? }`,description:`The agent on it – its pixel mark comes from the id, in its color; working makes it twinkle and reads "Name is on it"`},{name:`className`,type:`string`,description:`An extra class on the root`}],accessibility:[`A carousel region with its label; each card is a slide that reads "2 of 6: Add CSV export to the billing page"`,`One tab stop: the arrows go to the next and previous issue, Home and End to the first and last`,`Focus or hover pauses it, so nothing moves away while someone reads; the new issue is announced only while it's paused`,`The stack's buttons are labelled Previous issue and Next issue; a focus ring shows only for the keyboard`,`Priority, users and the change size have text next to their icons and a title with the full wording`],motion:[`Stack: the front card slides down and fades, then joins the back while the next moves up; the cards behind sit a little higher, smaller and fainter`,`Cycle: the strip above grows into the card while the open one folds into the strip below – the content blurs in once the card has grown`,`The working agent's pixel mark twinkles in a diagonal wave`,`A swipe sideways on the stack's front card goes on – left to the next, right back`,`Reduced motion turns all of it off and stops it going on by itself`,`The classic style has rounder cards with a hairline border, round buttons and firmer type – the same behavior as the clean one`],responsive:[`Up to 360px wide, narrower in a smaller container; the open card keeps its layout while it grows`,`Long titles end in …, the text stays at two lines, a long branch name shortens before the time does`,`In a narrow container (under 320px) the cycle's strips show only the tile and the title`,`Fixed heights – cards don't jump between short and long issues`,`Dark mode built in: switches when an ancestor (usually <html>) has the class dark or data-theme="dark"`],aiNotes:[`One issue per piece of work, newest or most urgent first`,`Keep titles short enough for one line and the text to two short sentences – what happened and what the agent does about it`,`Use users for issues that hit people and diff for changes in code; leave out what you don't know`,`Give each agent a stable id – its pixel mark comes from it – and set working only while it's on the issue`],related:[`agent-inbox`,`approval-gates`,`collaboration-stream`,`agent-sequence`]};export{e as docs};
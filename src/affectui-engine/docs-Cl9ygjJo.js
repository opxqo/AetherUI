var e={requirements:[`React 19`],whenToUse:[`A self-contained thing on a page: an agent, a project, an integration, a plan – with its name, a line about it and an action`,`A settings group: its title and note on top, the fields inside, Save in the footer`,`A grid or list of things to open – interactive, with a link as the title`,`A small set of choices shown as cards – interactive and selected, with aria-pressed on the title's button`],whenNotToUse:[`A floating panel on top of the page – use the Popover or the Dialog`,`Rows of a long list – plain rows with hairlines between them read faster than a stack of cards`,`Only a line between groups – use the Separator`,`One of the purpose-built cards: Approval Card, Decision Card, Project Card – they come with their behavior`],usage:`import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

export function AgentCard() {
  return (
    <Card>
      <CardHeader
        title="Support triage"
        description="Sorts new tickets and drafts the first reply"
        action={<button aria-label="More">⋯</button>}
      />
      <CardContent>142 tickets this week · 96% resolved</CardContent>
      <CardFooter>
        Running · started 2 min ago
        <button style={{ marginInlineStart: "auto" }}>Open</button>
      </CardFooter>
    </Card>
  );
}`,examples:[{title:`The whole card opens something`,code:`// The link in the title covers the card; the ⋯ button in action stays its own target
<Card interactive>
  <CardHeader
    title={<a href="/agents/support-triage">Support triage</a>}
    description="Sorts new tickets and drafts the first reply"
    action={<MenuButton />}
  />
</Card>`},{title:`Pick one of a few`,code:`<ul style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
  {modes.map((m) => (
    <Card key={m.id} as="li" interactive selected={mode === m.id}>
      <CardHeader
        titleAs="p"
        title={<button aria-pressed={mode === m.id} onClick={() => setMode(m.id)}>{m.title}</button>}
        description={m.text}
      />
    </Card>
  ))}
</ul>`},{title:`A settings group`,code:`<Card as="section" aria-labelledby="ws-title">
  <CardHeader id="ws-title" title="Workspace" description="Shown in the sidebar and in invites" titleAs="h2" />
  <CardContent>{/* fields */}</CardContent>
  <CardFooter><button style={{ marginInlineStart: "auto" }}>Save</button></CardFooter>
</Card>`}],props:[{name:`Card · as`,type:`"div" | "section" | "article" | "li"`,default:`"div"`,description:`The element it renders as – li inside a <ul> of cards, section or article when it stands for a part of the page`},{name:`Card · interactive`,type:`boolean`,description:`The whole card is a click target: it lifts on hover and a link or button in the title stretches over the card. Other buttons and links inside stay clickable on their own`},{name:`Card · selected`,type:`boolean`,description:`Shown as picked: a gray fill and a firmer edge, no colored ring. Say it to screen readers too – aria-pressed or aria-current on the title's button or link`},{name:`CardHeader · title`,type:`ReactNode`,description:`The title, in an h3 by default. A link or button here makes an interactive card clickable`},{name:`CardHeader · description`,type:`ReactNode`,description:`A quiet line or two under the title`},{name:`CardHeader · icon`,type:`ReactNode`,description:`Something small at the start – an icon, a logo, an agent's mark or a tile with one`},{name:`CardHeader · action`,type:`ReactNode`,description:`At the end of the title line, centred on it: an icon button, a menu, a badge`},{name:`CardHeader · titleAs`,type:`"h2" | "h3" | "h4" | "p"`,default:`"h3"`,description:`The title's element – pick the level that fits your page, or p for cards in a list of choices`},{name:`CardHeader · children`,type:`ReactNode`,description:`Anything more under the title and description, e.g. a row of badges`},{name:`CardContent`,type:`ComponentProps<"div">`,description:`The card's body – any content`},{name:`CardFooter`,type:`ComponentProps<"div">`,description:`A row at the bottom in quiet 12.5px text, on the gray tray under the card. Status or meta on the start; give the first button marginInlineStart: auto to push the buttons to the end. Put it directly inside Card`},{name:`...props`,type:`ComponentProps<"div">`,description:`className, style, id, ref, onClick and the rest go to each part's element`}],keyboard:[{keys:[`Tab`],description:`An interactive card is reached through the link or button in its title – the ring goes around the whole card – then through the other buttons inside`},{keys:[`Enter`],description:`Opens the title's link or presses its button`},{keys:[`Space`],description:`Presses the title's button`}],accessibility:[`The title is a real heading (h3 by default), so screen-reader users can jump from card to card`,`Interactive cards keep one click target – a link or button in the title – instead of a clickable <div>, so it's announced with its name and works from the keyboard`,`Buttons inside an interactive card stay separate targets above the stretched title; don't nest a second link that does the same thing`,`Selected is shown with a gray fill and edge, not color – say it with aria-pressed or aria-current as well`,`In Windows high-contrast mode the card keeps a visible edge, and a selected card a highlighted one`],motion:[`An interactive card's shadow deepens on hover over 160ms`,`With prefers-reduced-motion it changes without the transition`],responsive:[`Fills its container's width – set width on a grid or the card's style`,`Long titles and unbreakable words wrap inside the card instead of pushing it wider; the footer wraps its buttons onto a new line when narrow`,`No hover lift on touch screens, so it doesn't stick after a tap`,`Logical properties – right-to-left text mirrors the header and the footer`,`Dark mode built in: switches when an ancestor (usually <html>) has the class dark or data-theme="dark"`],aiNotes:[`Keep a card to one thing: a title, a line about it, at most one primary action`,`In a grid of cards, give every card the same parts so they line up – an empty description still takes no room`,`For choices, mark only the picked card selected; keep the others as they are rather than graying them out`],related:[`separator`,`badge`,`avatar`,`project-card`,`icon-button`]};export{e as docs};
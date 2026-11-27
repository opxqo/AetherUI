var e={requirements:[`React 19`,`Optional: @hugeicons/core-free-icons – its icon objects can be passed straight to an item's icon`],whenToUse:[`Where a page sits in a hierarchy: workspace, agent, runs, the run`,`Going back up several levels in one press – files and folders, a settings section, an issue in a project`,`Deep trails: the middle folds into a … menu past maxItems, and on its own when the row gets narrow`],whenNotToUse:[`Moving between pages of one list – use the Pagination`,`Switching between views on the same level – use the Segmented Control or tabs`,`Steps of a flow the user goes through in order – use the Stepper Form`,`Picking another workspace or project from the trail – put a Dropdown Menu on that crumb yourself`],usage:`import { Breadcrumb } from "@/components/ui/breadcrumb-clean";

export function RunHeader({ agent, run }: { agent: { id: string; name: string }; run: { title: string } }) {
  return (
    <Breadcrumb
      items={[
        { label: "Agents", href: "/agents" },
        { label: agent.name, href: \`/agents/\${agent.id}\` },
        { label: "Runs", href: \`/agents/\${agent.id}/runs\` },
        { label: run.title },
      ]}
    />
  );
}`,examples:[{title:`With a router`,code:`const navigate = useNavigate();

<Breadcrumb
  separator="chevron"
  items={path.map((folder, i) => ({
    label: folder.name,
    href: folder.url,
    // Runs before the link follows its href – stop it and let the router move instead
    onClick: (e) => {
      e.preventDefault();
      navigate(folder.url);
    },
  }))}
/>`}],props:[{name:`items`,type:`BreadcrumbItem[]`,description:`From the top down; the last one is the page you are on – shown in ink, not a link, marked aria-current="page"`},{name:`items[].label`,type:`string`,description:`The name. Long ones shorten with … at 200px and show in full on hover`},{name:`items[].href`,type:`string`,description:`Makes the crumb a link`},{name:`items[].onClick`,type:`(event) => void`,description:`Without href the crumb is a button; with href it runs first (call preventDefault to navigate with a router)`},{name:`items[].icon`,type:`ReactNode | HugeIcon`,description:`A 14px glyph before the label, e.g. the workspace's mark on the first crumb`},{name:`separator`,type:`"slash" | "chevron" | ReactNode`,default:`"slash"`,description:`What sits between the crumbs – a quiet slash, a 12px chevron (mirrored right to left) or your own`},{name:`maxItems`,type:`number`,default:`4`,description:`The most crumbs shown; past it the ones after the first fold into …, so the first and the last ones stay. A row too narrow folds more on its own`},{name:`aria-label`,type:`string`,default:`"Breadcrumb"`,description:`Names the navigation landmark`},{name:`...nav props`,type:`ComponentProps<"nav">`,description:`className, style, ref and the rest go to the <nav>`}],keyboard:[{keys:[`Tab`],description:`Moves through the crumbs and the …`},{keys:[`Enter`],description:`Follows a crumb, or opens the folded ones`},{keys:[`↓`,`↑`],description:`Moves through the folded crumbs; ↓ on the … opens them`},{keys:[`Home`,`End`],description:`The first or the last folded crumb`},{keys:[`Esc`],description:`Closes the folded crumbs and goes back to the …`}],accessibility:[`A <nav> landmark named Breadcrumb around an ordered list, so screen readers hear the levels and their count`,`The page you are on is marked aria-current="page" and isn't a link`,`Separators are hidden from screen readers`,`The … says how many crumbs it holds ("Show 2 more crumbs") and opens a real menu with aria-expanded; the focus moves in and comes back`,`Each label gets dir="auto", so a name in another script reads the right way`,`The ring shows only under keyboard focus (:focus-visible), never after a click`],motion:[`The current page slides in softly when you move to another level; the folded crumbs' menu fades and scales in`,`With prefers-reduced-motion it all appears at once`],responsive:[`One line that never wraps: crumbs shorten first, the current page last; when they would get too short, more of the middle folds into …`,`Touch screens get larger hit areas around the crumbs and the …, and taller menu rows – the text doesn't move`,`Right to left: the chevrons turn round and the menu opens from the right edge`,`Dark mode built in: switches when an ancestor (usually <html>) has the class dark or data-theme="dark"`],related:[`pagination`,`dropdown-menu`,`segmented-control`,`stepper-form`]};export{e as docs};
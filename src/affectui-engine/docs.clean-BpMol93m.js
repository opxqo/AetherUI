var e={requirements:[`React 19`],whenToUse:[`A sidebar or list next to a work area that people want wider or narrower: runs and their output, files and an editor, a thread and its detail`,`An editor over its output or log, stacked – nest a vertical group inside a pane`,`A pane that should fold away and come back – collapsible, with Enter on its handle or a drag past half its minimum`],whenNotToUse:[`Two views the user switches between rather than sees together – use tabs or the Segmented Control`,`A panel that slides over the page for a moment – use the Dialog or the Popover`,`Only scrolling inside a fixed box – use the Scroll Area (and put one inside each pane when its content is long)`],usage:`import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable-clean";

export function Workspace() {
  return (
    <div style={{ height: 480 }}>
      <ResizablePanelGroup direction="horizontal" onLayout={(sizes) => localStorage.setItem("workspace", JSON.stringify(sizes))}>
        <ResizablePanel defaultSize={30} minSize={20} maxSize={50} collapsible>
          <RunList />
        </ResizablePanel>
        <ResizableHandle withHandle aria-label="Resize the runs list" />
        <ResizablePanel defaultSize={70} minSize={40}>
          <ResizablePanelGroup direction="vertical">
            <ResizablePanel defaultSize={65}>
              <RunOutput />
            </ResizablePanel>
            <ResizableHandle aria-label="Resize the log" />
            <ResizablePanel defaultSize={35} minSize={15} collapsible>
              <RunLog />
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}`,examples:[{title:`Bring back a saved layout`,code:`const saved: number[] = JSON.parse(localStorage.getItem("workspace") ?? "[30, 70]");

<ResizablePanelGroup direction="horizontal" onLayout={(s) => localStorage.setItem("workspace", JSON.stringify(s))}>
  <ResizablePanel defaultSize={saved[0]} minSize={20}>…</ResizablePanel>
  <ResizableHandle />
  <ResizablePanel defaultSize={saved[1]}>…</ResizablePanel>
</ResizablePanelGroup>`},{title:`An icon rail when folded`,code:`<ResizablePanel defaultSize={24} minSize={18} collapsible collapsedSize={6}>
  <Sidebar />
</ResizablePanel>`}],props:[{name:`ResizablePanelGroup · direction`,type:`"horizontal" | "vertical"`,default:`"horizontal"`,description:`horizontal: panes side by side · vertical: stacked. The group fills its parent – give the parent a height`},{name:`ResizablePanelGroup · onLayout`,type:`(sizes: number[]) => void`,description:`Every pane's size in %, in order, after the user resizes – store it and pass it back as defaultSize`},{name:`ResizablePanelGroup · keyboardStep`,type:`number`,default:`5`,description:`How far an arrow key moves a handle, in %; Shift doubles it`},{name:`ResizablePanel · defaultSize`,type:`number`,description:`The size it starts at, in %. Panes without one share what is left; all sizes are scaled to add up to 100`},{name:`ResizablePanel · minSize / maxSize`,type:`number`,default:`0 / 100`,description:`Its smallest and largest size, in %`},{name:`ResizablePanel · collapsible`,type:`boolean`,default:`false`,description:`Snaps to collapsedSize when dragged past half its minimum; Enter on the handle next to it folds it and brings it back`},{name:`ResizablePanel · collapsedSize`,type:`number`,default:`0`,description:`Its size when folded, in %. At 0 it is hidden and inert; a little more keeps an icon rail`},{name:`ResizableHandle · withHandle`,type:`boolean`,default:`false`,description:`A small grip on the line, so it reads as draggable`},{name:`ResizableHandle · aria-label`,type:`string`,default:`"Resize"`,description:`What it resizes, read out by screen readers – e.g. "Resize the runs list"`},{name:`...div props`,type:`ComponentProps<"div">`,description:`className, style, id, ref … go to the group, the pane or the handle`}],keyboard:[{keys:[`Tab`],description:`Reaches each handle`},{keys:[`←`,`→`],description:`Move a handle between panes side by side (↑ ↓ for stacked ones); Shift moves twice as far`},{keys:[`Home`,`End`],description:`Make the pane before the handle as small or as large as it may get`},{keys:[`Enter`],description:`Fold the collapsible pane next to the handle, or bring it back to its size`}],accessibility:[`Each handle is a focusable role="separator" with aria-valuenow, aria-valuemin and aria-valuemax – the size of the pane before it in % – and aria-controls pointing at that pane`,`Name each handle with aria-label, so screen readers say what it resizes`,`A pane folded to 0 is inert: its controls leave the Tab order and screen readers skip it`,`The focus ring is drawn around the grab strip, inside it, so the panes never cut it; only on keyboard focus`],motion:[`A drag follows the pointer exactly; keys, Enter and a double-click glide the panes to their new size`,`The line firms up after a short rest under the pointer, so passing over it stays calm`,`With prefers-reduced-motion the panes jump to their size`],responsive:[`Sizes are in %, so the layout keeps its proportions at any width; a pane's content never pushes it wider – it scrolls`,`A 12px grab strip over the line (24px on touch screens) and a bigger grip on touch`,`Right to left: the panes and the arrow keys follow the reading direction`,`Dark mode built in: switches when an ancestor (usually <html>) has the class dark or data-theme="dark"`],related:[`scroll-area`,`separator`,`data-table`,`dialog`]};export{e as docs};
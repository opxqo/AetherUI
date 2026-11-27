var e={requirements:[`React 19`],whenToUse:[`A list, log or panel with a fixed height inside a card: sources, steps, messages, a run's output`,`A row that is wider than its card – attached files, chips, tabs – scrolled sideways`,`Anywhere the browser's thick scrollbar would look out of place, but scrolling should stay exactly as people know it`],whenNotToUse:[`The page itself – let the window scroll with its own bar`,`A long table with sorting and selection – use the Data Table, which brings its own scroller`,`Code – the Code Block scrolls its own lines`,`Panes the user should size – use Resizable and put a Scroll Area inside each pane`],usage:`import { ScrollArea } from "@/components/ui/scroll-area-clean";

export function Sources({ items }: { items: { title: string; site: string }[] }) {
  return (
    <ScrollArea maxHeight={240} fade aria-label="Sources">
      <ul>
        {items.map((s) => (
          <li key={s.title}>
            {s.title} · {s.site}
          </li>
        ))}
      </ul>
    </ScrollArea>
  );
}`,examples:[{title:`Sideways`,code:`<ScrollArea orientation="horizontal" aria-label="Attached files">
  <div style={{ display: "flex", gap: 6 }}>
    {files.map((f) => <FileChip key={f.id} file={f} />)}
  </div>
</ScrollArea>`},{title:`Fills a pane`,code:`// Give it a height (or flex: 1 and min-height: 0 in a column) instead of maxHeight
<ScrollArea style={{ height: "100%" }} viewportRef={logRef} onScroll={onLogScroll}>
  {lines.map((l) => <LogLine key={l.id} line={l} />)}
</ScrollArea>`}],props:[{name:`orientation`,type:`"vertical" | "horizontal" | "both"`,default:`"vertical"`,description:`Which way it scrolls; the other way is clipped`},{name:`type`,type:`"hover" | "scroll" | "always"`,default:`"hover"`,description:`When the bar shows: while the pointer is over the box or it scrolls · only while it scrolls · always, as long as there is more`},{name:`fade`,type:`boolean`,default:`false`,description:`Soft fades at the edges where there is more to scroll; they shrink as you reach an end`},{name:`maxHeight`,type:`number | string`,description:`How tall it grows before it scrolls. Or give it a fixed height with className or style`},{name:`viewportRef`,type:`Ref<HTMLDivElement>`,description:`The element that scrolls – for scrollTo, scrollTop or an IntersectionObserver root`},{name:`onScroll`,type:`UIEventHandler<HTMLDivElement>`,description:`Fires on the element that scrolls`},{name:`aria-label`,type:`string`,description:`Names the scrolling region for screen readers (or aria-labelledby)`},{name:`...div props`,type:`ComponentProps<"div">`,description:`className, style, id, ref … go to the outer box`}],keyboard:[{keys:[`Tab`],description:`Reaches the box, but only while it has something to scroll`},{keys:[`↑`,`↓`,`←`,`→`],description:`Scroll a little – the browser's own keys`},{keys:[`Page Up`,`Page Down`,`Space`],description:`Scroll a page`},{keys:[`Home`,`End`],description:`Jump to the start or the end`}],accessibility:[`Scrolling stays the browser's own – wheel, trackpad, touch, keyboard, find-in-page and scroll-into-view all work, nothing is hijacked`,`The box becomes a Tab stop only while it overflows, so keyboard users can scroll content that has no controls; when it has a name it is a region`,`The drawn bar is hidden from screen readers – it only shows where you are`,`The focus ring is drawn inside the box (offset −2px), so a card's edge never cuts it; only on keyboard focus`],motion:[`The bar fades in on hover and while scrolling and fades out a moment after; the thumb gets wider under the pointer`,`A press on the track pages smoothly`,`With prefers-reduced-motion it shows and hides at once and pages without the glide`],responsive:[`Follows its box and its content as either changes size – new rows, a narrower window, fonts loading`,`Touch screens scroll with the finger as usual; the slim bar only shows where you are while you scroll`,`Right to left: the bar sits on the left and the sideways thumb runs from the right`,`Dark mode built in: switches when an ancestor (usually <html>) has the class dark or data-theme="dark"`],related:[`resizable`,`data-table`,`code-block`,`separator`]};export{e as docs};
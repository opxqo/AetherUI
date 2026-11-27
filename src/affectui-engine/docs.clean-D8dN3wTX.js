var e={requirements:[`React 19`],whenToUse:[`A list, table, card or panel waiting for its data – the page keeps its shape, nothing jumps when the data lands`,`Text, avatars, badges and buttons whose size you know: give each skeleton the size of what it replaces`,`Wrap the skeletons of one area in Loading – one status for screen readers, and nothing flashes when the data is quick`],whenNotToUse:[`A single action that runs – use the Spinner, in the button or the row`,`An agent thinking or writing an answer – use the Thinking Loader`,`Data that never came – show an empty state with a first step, not skeletons forever`],usage:`import { Loading, Skeleton } from "@/components/ui/skeleton-clean";

export function RunList({ runs }: { runs?: Run[] }) {
  // Loading gets the list's own class, so its rows sit in the same layout
  if (!runs)
    return (
      <Loading label="Loading runs" className="run-list">
        {[212, 164, 176].map((w, i) => (
          <div key={i} className="run-row">
            <Skeleton width={16} height={16} radius={4} />
            {/* line: as tall as the 20px text line, the 10px bar centered in it */}
            <span className="run-row__title">
              <Skeleton line width={w} height={10} />
            </span>
          </div>
        ))}
      </Loading>
    );

  return (
    <div className="run-list">
      {runs.map((r) => (
        <div key={r.id} className="run-row">
          <AgentMark id={r.agent} />
          <span className="run-row__title">{r.title}</span>
        </div>
      ))}
    </div>
  );
}`,props:[{name:`Skeleton · width`,type:`number | string`,default:`"100%"`,description:`px or any CSS length; never wider than its parent`},{name:`Skeleton · height`,type:`number | string`,default:`12`,description:`The shape's own height`},{name:`Skeleton · radius`,type:`number | string`,default:`6px (--aui-radius-sm)`,description:`Corner radius – "50%" for an avatar`},{name:`Skeleton · line`,type:`boolean | number | string`,description:`Puts the shape in a box as tall as the text line it replaces (true = 1lh, or a length) and centers it there – the row keeps its height when the words land`},{name:`Skeleton · ...span props`,type:`ComponentProps<"span">`,description:`className, style, ref – with line they go to the line box`},{name:`Loading · label`,type:`string`,default:`"Loading"`,description:`What loads, for screen readers – "Loading runs"`},{name:`Loading · className`,type:`string`,description:`The real layout's class, so the grid or list is the same one the data fills`},{name:`Loading · ...div props`,type:`ComponentProps<"div">`,description:`style, ref, data-* – everything goes to the wrapper`}],accessibility:[`Skeletons are aria-hidden – a screen reader hears nothing of the gray shapes`,`Loading is role="status" with aria-busy and a label, so it says once what is loading`,`Swap Loading for the real content when the data lands; the status goes with it`],motion:[`A soft sheen sweeps across every skeleton at once (1.6s), so a whole list breathes as one`,`Loading fades its skeletons in after 150ms – a fast load shows the data straight away, no flash of gray`,`With prefers-reduced-motion the sheen stops; the shapes stay`,`Speed and delay as variables: --ui-sklc-speed on .ui-sklc, --ui-sklc-delay on .ui-sklc-loading`],responsive:[`Never wider than its parent (max-width: 100%), so fixed widths hold on phones`,`Give the Loading wrapper the real layout's class – the narrow layout of the data applies to the skeletons too`,`Dark mode built in: switches when an ancestor (usually <html>) has the class dark or data-theme="dark"`],related:[`spinner`,`thinking-loader`,`data-table`,`progress-tracker`]};export{e as docs};
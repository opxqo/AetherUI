var e={requirements:[`React 19`],whenToUse:[`Usage-based billing and metering – API calls, tokens, events, minutes per day`,`A usage card where today is still counting and should look alive`,`A calm daily bar chart that reads as a whole, with totals above it`,`Showing what a day was made of – calls per tool, tokens per model – in percent on hover`],whenNotToUse:[`Comparing series or periods – use Trend Chart`,`Hundreds of days – the bars get too thin; group them into weeks first`],usage:`import { MeteringChart } from "@/components/ui/metering-chart-clean";

export function ApiCalls() {
  return (
    <MeteringChart
      title="API calls"
      live
      period="Sep 1 – Sep 21"
      data={[
        { label: "Sep 1", value: 1870 },
        { label: "Sep 2", value: 2290 },
        { label: "Sep 3", value: 2860 },
      ]}
      totals={[
        { label: "Total volume", value: 50390, format: (n) => \`$\${Math.round(n).toLocaleString()}\` },
        { label: "Total events", value: 36000 },
      ]}
    />
  );
}`,examples:[{title:`What each day was made of`,code:`<MeteringChart
  title="API calls"
  data={[
    { label: "Sep 1", value: 1870, breakdown: [
      { label: "GitHub", value: 710, logo: <GitHubLogo /> },
      { label: "Slack", value: 450, logo: <SlackLogo /> },
      { label: "Notion", value: 300, logo: <NotionLogo /> },
    ] },
  ]}
/>`},{title:`Without a live bar or badge`,code:`<MeteringChart title="Tokens" data={days} badge="" />`},{title:`Your own palette`,code:`<MeteringChart title="Minutes" data={days} colors={["#c7f0e1", "#cfe3f8", "#e2d8f6"]} accent="#0f9d78" />`}],props:[{name:`title`,type:`string`,description:`Heading of the card`},{name:`data`,type:`MeteringDay[]`,description:`{ label, value, breakdown? } per day, oldest first; a missing or broken value leaves an empty slot. breakdown: { label, value, logo? }[] – shown with its logo in the tag as whole percentages that add up to 100, largest first`},{name:`totals`,type:`MeteringTotal[]`,description:`{ label, value, format? } – figures under the title that roll to their new values`},{name:`period`,type:`string`,description:`The span on the right, e.g. "Sep 1 – Sep 21"`},{name:`live`,type:`boolean`,default:`false`,description:`The last bar is today and still counting: accent color, a running sheen, a turning spinner in the pink badge`},{name:`badge`,type:`string`,default:`"Real-time" when live`,description:`Text next to the title; empty for none`},{name:`format`,type:`(n: number) => string`,default:`1,284`,description:`Formats the tag and the totals`},{name:`axisFormat`,type:`(n: number) => string`,description:`Shorter numbers for the value axis, e.g. 4.5k`},{name:`colors`,type:`string[]`,default:`light blue → lilac → mauve`,description:`Colors the bars drift through from left to right`},{name:`accent`,type:`string`,default:`"#5e5cff"`,description:`Color of the live bar`},{name:`height`,type:`number`,default:`168`,description:`Height of the plot in px`},{name:`emptyText`,type:`string`,default:`"No usage yet"`,description:`Quiet text when there is nothing to draw`},{name:`breakdownLimit`,type:`number`,default:`4`,description:`How many parts the tag lists – the smaller ones fold into one row`},{name:`otherLabel`,type:`string`,default:`"Other"`,description:`Label of the folded row`},{name:`className`,type:`string`,description:`Extra class on the card`}],keyboard:[{keys:[`Tab`],description:`Focus the chart`},{keys:[`←`,`→`],description:`Move to the previous or next day`},{keys:[`Home`,`End`],description:`Jump to the first day or today`},{keys:[`Esc`],description:`Close the tag`}],accessibility:[`The chart is one focusable stop, readable with the arrow keys; the tag is a polite live region`,`Totals are read out with their final value, never a number on its way`,`The breakdown is part of the tag's text, so it is read out with the day`],motion:[`With a breakdown the tag opens beside the bar, centered on the chart's lines, and glides along as you move; the share bars ease to their new width`,`Bars rise from the left in a wave on first view; heights and the axis ease when values change`,`The live bar carries a slow sheen and the badge's spinner turns; reduced motion turns all of it off`],responsive:[`Fills its container; bars stay 11px wide and thin out on narrow cards, the period moves under the title`,`Dark mode built in: switches when an ancestor (usually <html>) has the class dark or data-theme="dark"`],related:[`trend-chart`,`stat-card`,`usage-meter`]};export{e as docs};
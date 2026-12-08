var e={requirements:[`React 19`],whenToUse:[`Showing what your agents used week by week and where it's heading by the end of the period`,`Making clear what drove a jump – a model or agent added, marked with its logo where it happened`,`Planning a token budget: the forecast with its change on now, in a fan of the likely and the possible range`],whenNotToUse:[`Spend split by model or provider – use Model Usage`,`One budget filling up against its limit – use Token Budget`,`A single number with a small trend line – use KPI Chart`],usage:`import { useState } from "react";
import { TokenForecast, type ForecastPoint } from "@/components/ui/token-forecast";

const points: ForecastPoint[] = [
  { label: "Week of Jul 6", value: 2_500_000, tick: "Jul" },
  { label: "Week of Jul 13", value: 2_550_000 },
  // … one point a week; the last one with a value is now
  { label: "Week of Oct 19", value: 7_400_000 },
  { label: "Week of Oct 26", forecast: 7_900_000, low: 7_750_000, high: 8_100_000, tick: "Nov" },
  // … the weeks still to come get a forecast and its likely range
];

export function Usage() {
  const [period, setPeriod] = useState("6m");
  return (
    <TokenForecast
      title="Agent Token Forecast 2026"
      periods={[{ id: "6m", label: "6 months" }, { id: "12m", label: "12 months" }]}
      period={period}
      onPeriodChange={setPeriod}
      points={points}
      events={[{ at: 6, label: "Claude added", logo: <ClaudeLogo /> }]}
    />
  );
}`,examples:[{title:`What changed`,code:`// at is the point it happened at; from the last event on, the line turns pink with a dot per week,
// and the third number says how much it grew since
events={[
  { at: 6, label: "Claude added", logo: <ClaudeLogo /> },
  { at: 11, label: "Codex added", logo: <OpenAILogo /> },
]}`},{title:`Other numbers`,code:`// Anything counted per week works – requests, dollars, minutes
<TokenForecast {...props} unit="USD" usedLabel="Spent this week" format={(n) => "$" + n.toLocaleString()} />`},{title:`No switch`,code:`// Leave periods out (or give one) and the head shows the title alone
<TokenForecast title="Tokens this quarter" points={points} />`}],props:[{name:`title`,type:`string`,description:`The chart's name, top left`},{name:`points`,type:`ForecastPoint[]`,description:`{ label, value?, forecast?, low?, high?, tick? } – one per week; value for what was used, forecast for what's to come, low and high for a forecast week's likely range – the fan's inner part, the possible one twice as wide, tick for a label on the x-axis`},{name:`events`,type:`ForecastEvent[]`,description:`{ at, label, logo? } – what changed and at which point; a line from the top with the logo on a white tile, a card with the week and the growth since on hover or focus`},{name:`periods`,type:`{ id: string; label: string }[]`,description:`The periods in the switch, top right – two or more, or no switch`},{name:`period`,type:`string`,description:`The period shown – the first by default`},{name:`onPeriodChange`,type:`(id: string) => void`,description:`Called with the period picked; pass the points for it`},{name:`usedLabel`,type:`string`,description:`The first number's name – "This week" by default`},{name:`forecastLabel`,type:`string`,description:`The second number's name – "Forecast" by default`},{name:`likelyLabel`,type:`string`,description:`The fan's inner part in the tooltip – "Likely" by default`},{name:`possibleLabel`,type:`string`,description:`The fan's outer part in the tooltip – "Possible" by default`},{name:`unit`,type:`string`,description:`After the numbers – "tokens" by default`},{name:`format`,type:`(n: number) => string`,description:`Formats every value – 7.4M, 980k by default`},{name:`className`,type:`string`,description:`An extra class on the root`}],keyboard:[{keys:[`Tab`],description:`The period switch, the chart, then each event's logo`},{keys:[`←`,`→`],description:`Read the week before or after – on the chart`},{keys:[`Home`,`End`],description:`The first or the last week`},{keys:[`Esc`],description:`Hide the tooltip`}],accessibility:[`The switch's options are buttons with aria-pressed`,`Each event's logo is a button labelled with what changed, the week and the growth since; its card shows on focus too`,`The chart is one focusable group; a polite live region reads the week focused – its value, the likely and the possible range, or the forecast`,`A focus ring shows only for the keyboard`,`The chart reads left to right in any page; the title and labels keep their own direction`],motion:[`The line draws from the left with the striped area under it, the pink part follows dot by dot, then the forecast and its fan sweep out`,`The event logos drop in onto their lines; the dot at now pulses softly`,`Switching the period plays it again; reduced motion shows it at once`],responsive:[`Fills its container's width; the plot is a fixed height, so nothing jumps when the period changes`,`Below 440px the switch moves under the title and the numbers get less room; the number cards wrap to fewer columns`,`Long titles and labels end in …, the full text on hover; numbers read 980k, 7.4M or 1.2B`,`Dark mode built in: switches when an ancestor (usually <html>) has the class dark or data-theme="dark"`,`The classic style puts it in one soft gray tray – the title and switch on it, the chart and the numbers on a white card – with a pill-shaped switch and badges and firmer type; the same behavior as the clean one`],aiNotes:[`Give every week a label, and a tick only where a new month starts`,`Give low and high to the weeks still to come – they draw the fan, widening the further out it goes`,`Keep event labels short – "Claude added" – and pass the company's logo as a small SVG`],related:[`model-usage`,`token-budget`,`kpi-chart`,`trend-chart`]};export{e as docs};
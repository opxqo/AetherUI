var e={requirements:[`React 19`],whenToUse:[`Showing how much each AI company's models were used in a period – tokens, cost or requests – and how that splits across their models`,`A usage or billing page for a team that runs several providers side by side`,`Showing what the usage went into – search, analyze, code, test – across every model, or for one company`],whenNotToUse:[`Usage over time, day by day – use KPI Chart or Breakdown Chart`,`Plan limits and credits left – use Usage Meter`,`Where one run's money went, step by step – use Cost Waterfall`],usage:`import { ModelUsage, type UsageCompany } from "@/components/ui/model-usage";

const companies: UsageCompany[] = [
  {
    id: "anthropic",
    name: "Anthropic",
    logo: <ClaudeLogo />,
    models: [
      { id: "sonnet", name: "Claude Sonnet 5.5", usage: { tokens: 2_180_000, cost: 6.54, requests: 838 } },
      { id: "opus", name: "Claude Opus 5.5", usage: { tokens: 1_240_000, cost: 18.6, requests: 477 } },
    ],
  },
  {
    id: "openai",
    name: "OpenAI",
    logo: <OpenAILogo />,
    models: [{ id: "gpt", name: "GPT-5.5", usage: { tokens: 1_520_000, cost: 15.2, requests: 585 } }],
  },
];

export function Usage() {
  return <ModelUsage companies={companies} previous={{ tokens: 4_100_000, cost: 31.4, requests: 1620 }} />;
}`,examples:[{title:`Tasks below the bars`,code:`// Give each model what its usage went into – the list below adds them up across every model,
// and pointing at a bar shows just that company's
{
  id: "opus",
  name: "Claude Opus 5.5",
  usage: { tokens: 1_240_000 },
  tasks: {
    analyze: { tokens: 372_000 },
    code: { tokens: 496_000 },
    test: { tokens: 186_000 },
    search: { tokens: 186_000 },
  },
}`},{title:`One measure, your own period`,code:`<ModelUsage
  companies={companies}
  metrics={["cost"]}
  title="November"
  previous={{ cost: 1840 }}
  since="October"
/>`},{title:`Colors and task kinds of your own`,code:`// Companies take the palette's red, yellow, green, blue… in order – or set color.
// Eight task kinds are built in: search, analyze, code, test, plan, read, write, check.
<ModelUsage
  companies={[{ ...anthropic, color: "#d97757" }, ...rest]}
  kinds={{ browse: { label: "Browse", color: "var(--aui-teal, #13b3a0)", icon: <GlobeIcon /> } }}
/>`}],props:[{name:`companies`,type:`UsageCompany[]`,description:`One bar each, in its color, with its logo and name under it`},{name:`UsageCompany.models`,type:`UsageModel[]`,description:`A segment each – the most used at the bottom, darkest, the rest in lighter shades of the company's color`},{name:`UsageModel.usage`,type:`{ tokens?, cost?, requests? }`,description:`What it used in the period, per measure – cost in dollars`},{name:`UsageModel.tasks`,type:`Record<kind, { tokens?, cost?, requests? }>`,description:`What its usage went into – adds the task list below the bars`},{name:`UsageCompany.color / logo`,type:`string / ReactNode`,description:`Its color (the palette in order by default) and its logo under the bar and in the card`},{name:`metrics / defaultMetric`,type:`UsageMetric[] / UsageMetric`,description:`The measures to switch between, and the one shown first – tokens, cost, requests; one alone hides the switch`},{name:`title`,type:`string`,description:`The period's name above the total – "This week" by default`},{name:`previous / since`,type:`{ tokens?, cost?, requests? } / string`,description:`Last period's totals – adds "+38% since last week", green up, red down`},{name:`kinds`,type:`Record<string, { label, color, icon? }>`,description:`Names, colors and icons for task kinds of your own, or to change the built-in ones`},{name:`className`,type:`string`,description:`Extra class on the root – set the color variables on it`}],keyboard:[{keys:[`Tab`],description:`Two stops: the measure switch, then the chart`},{keys:[`←`,`→`],description:`Walk the bars – each shows its models in the card and its company's tasks below`},{keys:[`Home`,`End`],description:`The first, the last bar`},{keys:[`Esc`],description:`Close the card`}],accessibility:[`The bars are buttons named with the company and its total; the card is a tooltip they point to`,`The measure switch is a group of pressed buttons`,`The task list is named after what it shows – all models, or the company pointed at`,`Focus rings show for the keyboard only, in light and dark`,`Color never carries meaning alone: every model and task is named with its value`],motion:[`The bars rise one after the other when the chart comes in`,`Switching the measure resizes the bars and segments smoothly – they keep their order and shades`,`Pointing at a bar fades the others and opens its card beside it`,`Reduced motion turns it all off`],responsive:[`The classic style has a rounder card and bars, round task tiles and a pill switch – the same behavior as the clean one`,`Fills its container's width; up to four or five companies read best`,`Below 420px the switch moves under the total, company names give way to their logos, the tasks stack in one column and the card spans the chart`,`Numbers stay short at any size: 2.24T tokens, $12.4M, 1.2M requests; a model's sliver of a bar reads "<1%"`,`No usage at all shows "No usage this week" across the empty chart`,`The card sits beside its bar – right of it on the left half, left of it on the right half – so it never covers the header`,`Broken data holds: a value that isn't a number or below 0 counts as 0, a company without models stands empty with 0, a company without a logo shows its name only, an unknown task kind gets a grey square and its own name`,`Dark mode built in: switches when an ancestor (usually <html>) has the class dark or data-theme="dark"`],aiNotes:[`Give every company and model a stable id`,`Pass the same measures for every model – tokens, cost in dollars, requests`,`Model order comes from the first measure and stays when switching`,`Task kinds use the built-in names – search, analyze, code, test, plan, read, write, check – so they get their icon and color`],related:[`reasoning-summary`,`usage-meter`,`breakdown-chart`,`cost-waterfall`]};export{e as docs};
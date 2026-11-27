var e={requirements:[`React 19`],whenToUse:[`Hero or feature section of an AI product that lets people pick their model – it shows the choice at a glance`,`Beside a headline or in a feature card – it fades into the page on the right and at the bottom, so it can sit at an edge`,`Launch posts and OG images – a still frame with playing={false} reads well small`],whenNotToUse:[`As the real model picker – it's a picture of one; nothing in it can be clicked. Use Model Picker for that`,`In tight spaces – it needs about 340 × 320px, and its fades want room around it`],usage:`import { ModelMenu } from "@/components/ui/model-menu";

export function Hero() {
  return (
    <section className="relative">
      <h1>Every frontier model, one place</h1>
      <ModelMenu className="absolute right-0 top-24" />
    </section>
  );
}`,examples:[{title:`Your own models`,code:`<ModelMenu
  title="Fast models"
  models={[
    { name: "Haiku 5.5", logo: <AnthropicMark /> },
    { name: "GPT-6 Mini", logo: <OpenAIMark /> },
    { name: "Flash", logo: <GeminiMark /> },
  ]}
  selected={0}
/>`},{title:`Still, on Claude Opus`,code:`<ModelMenu playing={false} selected={2} />`}],props:[{name:`models`,type:`MenuModel[]`,description:`The rows: name and logo (any node, about 16px) – DeepSeek, GPT, Claude Opus, Gemini, Mistral Large, Qwen and Llama by default`},{name:`title`,type:`string | null`,default:`"Best models"`,description:`The quiet header above the rows – null leaves it out`},{name:`selected`,type:`number`,default:`1`,description:`The picked row, where the band starts`},{name:`playing`,type:`boolean`,default:`true`,description:`The band glides on to the next model now and then – false holds it on selected`},{name:`hold`,type:`number`,default:`2200`,description:`How long the band stays on a model, in ms`},{name:`walk`,type:`number`,default:`3`,description:`How many rows from the top the band walks through – the lower ones sit in the fade`},{name:`className`,type:`string`,description:`Extra class on the root`}],accessibility:[`Decorative: the whole illustration is hidden from screen readers and takes no clicks`,`With prefers-reduced-motion nothing moves: the band stays on the selected row`],motion:[`The pink band with the check glides from one model to the next in about half a second, then stays for hold ms`,`The card's right edge, its foot and the last row stay faded into the page; the check is always in view`],responsive:[`Fixed size, about 340 × 320px with its fades – scale it with zoom or a transform for smaller screens`,`Dark mode built in: switches when an ancestor (usually <html>) has the class dark or data-theme="dark"`],aiNotes:[`Logos are plain nodes – pass any 16px SVG; the defaults are the makers' own marks drawn inline`,`Rows are a fixed 32px, so long names cut off with an ellipsis instead of moving the band`],related:[`inspect-agent-card`,`inspect-composer`,`model-picker`,`model-wheel`]};export{e as docs};
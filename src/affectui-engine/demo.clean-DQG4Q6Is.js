import{t as e}from"./jsx-runtime-CTsRTJUX.js";import{t}from"./component.clean-kJDVOduR.js";/* empty css             */var n=e(),r=`import { defineAgent } from "@acme/agents";

export const reviewer = defineAgent({
  name: "Code reviewer",
  model: "claude-opus",
  tools: ["github", "linear"],
  // Ask before anything leaves the repo
  approval: { required: true, timeout: "2h" },
  maxSteps: 24,
});
`,i=`npm install @acme/agents
npx acme run reviewer --watch`;function a(){return(0,n.jsxs)(`div`,{className:`codeb-demo`,children:[(0,n.jsx)(t,{language:`ts`,filename:`agents/reviewer.ts`,code:r,showLineNumbers:!0,highlightLines:[8,9]}),(0,n.jsx)(t,{language:`bash`,code:i})]})}export{a as default};
export { t as __InnerComponent };

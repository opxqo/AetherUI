import{t as e}from"./react-BkAXpnfr.js";import{t}from"./jsx-runtime-CTsRTJUX.js";import{t as n}from"./HugeiconsIcon-C2cDExRS.js";import{t as r}from"./MoreHorizontalIcon-CBUy2huH.js";/* empty css             */var i=e(),a=t();function o({as:e=`div`,interactive:t,selected:n,className:r,children:o,...s}){let c=[`div`,`section`,`article`,`li`].includes(e)?e:`div`,d=i.Children.toArray(o),f=e=>(0,i.isValidElement)(e)&&e.type===l,p=d.filter(e=>!f(e)),m=d.filter(f);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(`style`,{href:`ui-card`,precedence:`default`,children:u}),(0,a.jsxs)(c,{className:[`ui-crd`,r].filter(Boolean).join(` `),"data-interactive":t?``:void 0,"data-selected":n?``:void 0,...s,children:[p.length>0&&(0,a.jsx)(`div`,{className:`ui-crd__card`,children:p}),m]})]})}function s({title:e,description:t,icon:n,action:r,titleAs:i=`h3`,className:o,children:s,...c}){let l=[`h2`,`h3`,`h4`,`p`].includes(i)?i:`h3`,u=e=>e!=null&&e!==!1&&e!==``;return(0,a.jsxs)(`div`,{className:[`ui-crd__head`,o].filter(Boolean).join(` `),...c,children:[u(n)&&(0,a.jsx)(`span`,{className:`ui-crd__icon`,children:n}),(0,a.jsxs)(`div`,{className:`ui-crd__titles`,children:[u(e)&&(0,a.jsx)(l,{className:`ui-crd__title`,children:e}),u(t)&&(0,a.jsx)(`p`,{className:`ui-crd__desc`,children:t}),s]}),u(r)&&(0,a.jsx)(`div`,{className:`ui-crd__action`,children:r})]})}function c({className:e,...t}){return(0,a.jsx)(`div`,{className:[`ui-crd__body`,e].filter(Boolean).join(` `),...t})}function l({className:e,...t}){return(0,a.jsx)(`div`,{className:[`ui-crd__foot`,e].filter(Boolean).join(` `),...t})}var u=`
/* Colors as variables – override them on .ui-crd (see Theming in the docs) */
.ui-crd {
  --ui-crd-tray: var(--aui-subtle, #f0f0f0);
  --ui-crd-tray-selected: #e6e6e6;
  --ui-crd-surface: var(--aui-surface, #ffffff);
  --ui-crd-strong: var(--aui-ink, #171717);
  --ui-crd-ink: var(--aui-ink, #404040);
  --ui-crd-muted: var(--aui-muted, #6b6b6b);
  --ui-crd-faint: #8f8f8f;
  --ui-crd-line: var(--aui-border, #ececec);
  --ui-crd-line-strong: var(--aui-border-strong, #d9d9d9);
  --ui-crd-shadow: var(--aui-shadow-card, 0 0 0 1px var(--ui-crd-line), 0 1px 2px rgba(0, 0, 0, 0.04));
  --ui-crd-shadow-hover: 0 0 0 1px var(--ui-crd-line-strong), 0 2px 6px -1px rgba(0, 0, 0, 0.08);
  --ui-crd-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-crd-radius: calc(var(--aui-radius-lg, 16px) + 4px);
  --ui-crd-pad: 16px;

  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 0;
  margin: 0;
  padding: 4px;
  border-radius: var(--ui-crd-radius);
  background: var(--ui-crd-tray);
  color: var(--ui-crd-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  text-align: start;
  list-style: none;
  -webkit-font-smoothing: antialiased;
  transition: background-color 160ms ease;
}
.ui-crd *, .ui-crd *::before, .ui-crd *::after { box-sizing: border-box; }

/* The white card on the tray */
.ui-crd__card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
  padding: var(--ui-crd-pad);
  border-radius: var(--aui-radius-lg, 16px);
  background: var(--ui-crd-surface);
  box-shadow: var(--ui-crd-shadow);
  transition: box-shadow 160ms ease;
}

/* ----- Header: icon · title and quiet line · action ----- */
.ui-crd__head { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-crd__icon { display: flex; flex: none; align-items: center; justify-content: center; min-width: 20px; min-height: 20px; color: var(--ui-crd-muted); }
.ui-crd__icon > svg { display: block; width: 16px; height: 16px; }
.ui-crd__titles { display: grid; flex: 1; gap: 2px; min-width: 0; }
.ui-crd__title { margin: 0; font-size: 14px; line-height: 20px; font-weight: 500; letter-spacing: -0.01em; color: var(--ui-crd-strong); overflow-wrap: anywhere; }
.ui-crd__desc { margin: 0; font-size: 13px; line-height: 20px; color: var(--ui-crd-muted); overflow-wrap: anywhere; }
/* The action sits on the title's line, centred on it – a 32px button reaches 6px above and below */
.ui-crd__action { display: flex; flex: none; align-items: center; gap: 4px; height: 20px; }

/* ----- Content ----- */
.ui-crd__body { min-width: 0; overflow-wrap: anywhere; }

/* ----- Footer on the tray: text lines up with the card's text, a 32px button sits 6px from the tray's edges ----- */
.ui-crd__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  min-width: 0;
  min-height: 40px;
  padding-block: 4px 0;
  padding-inline: var(--ui-crd-pad) 2px;
  font-size: 12.5px;
  line-height: 18px;
  color: var(--ui-crd-faint);
}
/* A footer alone, without a card above it */
.ui-crd__foot:first-child { padding-block: 0; }

/* ----- Interactive: the whole card is a click target ----- */
.ui-crd[data-interactive] { cursor: pointer; }
.ui-crd[data-interactive]:hover .ui-crd__card { box-shadow: var(--ui-crd-shadow-hover); }
/* The title's link or button reads like the title and stretches over the whole card */
.ui-crd[data-interactive] .ui-crd__title :is(a, button) {
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  color: inherit;
  text-align: inherit;
  text-decoration: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.ui-crd[data-interactive] .ui-crd__title :is(a, button)::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: var(--ui-crd-radius);
}
/* Other controls in the card stay clickable above the stretched title */
.ui-crd[data-interactive] :is(a, button, input, select, textarea, label, summary, [tabindex]):not(.ui-crd__title *) {
  position: relative;
  z-index: 1;
}
/* The ring goes around the whole tray, not the title text */
.ui-crd[data-interactive] .ui-crd__title :is(a, button):focus-visible { outline: none; }
.ui-crd[data-interactive] .ui-crd__title :is(a, button):focus-visible::after {
  outline: 2px solid var(--ui-crd-focus);
  outline-offset: 2px;
}

/* ----- Selected: a darker tray and a firmer edge, no colored ring ----- */
.ui-crd[data-selected] { background: var(--ui-crd-tray-selected); }
.ui-crd[data-selected] .ui-crd__card { box-shadow: 0 0 0 1px var(--ui-crd-line-strong), 0 1px 2px rgba(0, 0, 0, 0.04); }

/* Touch screens: no hover lift that sticks after a tap */
@media (hover: none) {
  .ui-crd[data-interactive]:hover:not([data-selected]) .ui-crd__card { box-shadow: var(--ui-crd-shadow); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-crd, .ui-crd__card { transition: none; }
}
/* Windows high contrast: shadows are dropped – a border keeps the card's edge */
@media (forced-colors: active) {
  .ui-crd__card { border: 1px solid CanvasText; }
  .ui-crd[data-selected] { outline: 2px solid Highlight; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-crd {
  --ui-crd-tray: var(--aui-subtle, #111113);
  --ui-crd-tray-selected: #26262a;
  --ui-crd-surface: var(--aui-surface, #19191b);
  --ui-crd-strong: var(--aui-ink, #ededed);
  --ui-crd-ink: var(--aui-ink, #c8c8cc);
  --ui-crd-muted: var(--aui-muted, #a1a1a6);
  --ui-crd-faint: #8b8b92;
  --ui-crd-line: var(--aui-border, #2a2a2e);
  --ui-crd-line-strong: var(--aui-border-strong, #3a3a40);
  --ui-crd-shadow: var(--aui-shadow-card, 0 0 0 1px var(--ui-crd-line));
  --ui-crd-shadow-hover: 0 0 0 1px var(--ui-crd-line-strong), 0 2px 6px rgba(0, 0, 0, 0.4);
  --ui-crd-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`,d=[0,120,240,120,240,360,240,360,480],f=e=>{let t=0;for(let n of e)t=t*31+n.charCodeAt(0)>>>0;for(let e=0;e<64;e++){let n=t>>e%26&63,r=[0,1,2].flatMap(e=>{let t=n>>e*2&1;return[t,n>>e*2+1&1,t]});if(r.filter(Boolean).length>=5)return r;t=t*1103515245+12345>>>0}return[1,0,1,0,1,0,1,0,1]};function p({id:e,busy:t,color:n}){return(0,a.jsx)(`span`,{className:`crd-demo-mark`,"data-busy":t||void 0,style:n?{"--crd-demo-mark":n}:void 0,"aria-hidden":!0,children:f(e).map((e,t)=>(0,a.jsx)(`i`,{"data-on":e?``:void 0,style:{animationDelay:`${d[t]}ms`}},t))})}var m=[{id:`draft`,title:`Draft only`,text:`You send every reply`},{id:`send`,title:`Send for me`,text:`Asks before refunds`}],h=[{label:`Tickets`,value:`142`},{label:`Resolved`,value:`96%`},{label:`Spent today`,value:`$4.20`}];function g(){let[e,t]=(0,i.useState)(`draft`);return(0,a.jsxs)(`div`,{className:`crd-demo crd-demo--classic`,children:[(0,a.jsxs)(o,{as:`section`,"aria-label":`Support triage`,children:[(0,a.jsx)(s,{icon:(0,a.jsx)(`span`,{className:`crd-demo__tile`,children:(0,a.jsx)(p,{id:`support-triage`,busy:!0})}),title:`Support triage`,description:`Sorts new tickets and drafts the first reply`,action:(0,a.jsx)(`button`,{type:`button`,className:`crd-demo__more`,"aria-label":`More for Support triage`,children:(0,a.jsx)(n,{icon:r,size:16,strokeWidth:1.5})})}),(0,a.jsx)(c,{children:(0,a.jsx)(`dl`,{className:`crd-demo__stats`,children:h.map(e=>(0,a.jsxs)(`div`,{children:[(0,a.jsx)(`dt`,{children:e.label}),(0,a.jsx)(`dd`,{children:e.value})]},e.label))})}),(0,a.jsxs)(l,{children:[(0,a.jsx)(`span`,{className:`crd-demo__state`,children:`Running · started 2 min ago`}),(0,a.jsx)(`button`,{type:`button`,className:`crd-demo__btn`,children:`Open`})]})]}),(0,a.jsx)(`div`,{className:`crd-demo__label`,id:`crd-demo-mode`,children:`Replies`}),(0,a.jsx)(`ul`,{className:`crd-demo__modes`,"aria-labelledby":`crd-demo-mode`,children:m.map(n=>(0,a.jsx)(o,{as:`li`,interactive:!0,selected:e===n.id,children:(0,a.jsx)(s,{titleAs:`p`,title:(0,a.jsx)(`button`,{type:`button`,"aria-pressed":e===n.id,onClick:()=>t(n.id),children:n.title}),description:n.text})},n.id))})]})}export{g as default};
export { s as __InnerComponent };

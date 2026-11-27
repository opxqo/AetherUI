import{t as e}from"./react-BkAXpnfr.js";import{t}from"./jsx-runtime-CTsRTJUX.js";import{t as n}from"./HugeiconsIcon-C2cDExRS.js";import{t as r}from"./CodeIcon-D_1ATyfx.js";import{n as i,r as a,t as o}from"./TextItalicIcon-Bf8QbmXo.js";/* empty css             */var s=e(),c=t();function l(e){let{items:t,size:n=`md`,variant:r=`tray`,disabled:i=!1,"aria-label":a,"aria-labelledby":o,className:l}=e,f=e.type===`single`,p=(0,s.useMemo)(()=>{let e=new Set;return(Array.isArray(t)?t:[]).filter(t=>!t||t.value==null||e.has(String(t.value))?!1:(e.add(String(t.value)),!0))},[t]),m=n===`sm`||n===`lg`?n:`md`,h=r===`buttons`?`buttons`:`tray`,[g,_]=(0,s.useState)(()=>u(e.defaultValue)),v=e.value!==void 0,y=v?u(e.value):g,b=(0,s.useRef)(null),[x,S]=(0,s.useState)(null),C=t=>{let n=p.find(e=>e.value===t);if(!n||n.disabled||i)return;let r=y.includes(t),a=f?r?[]:[t]:p.map(e=>e.value).filter(e=>e===t?!r:y.includes(e));v||_(a),e.type===`single`?e.onChange?.(a[0]??null):e.onChange?.(a)},w=p.filter(e=>!e.disabled&&!i),T=w.find(e=>e.value===x)?.value??w.find(e=>y.includes(e.value))?.value??w[0]?.value;return(0,c.jsxs)(`div`,{ref:b,role:`group`,"aria-label":a,"aria-labelledby":o,"aria-disabled":i||void 0,className:[`ui-tgl`,l].filter(Boolean).join(` `),"data-size":m,"data-variant":h,"data-disabled":i||void 0,onKeyDown:e=>{if(!w.length||e.altKey||e.ctrlKey||e.metaKey)return;let t=Array.from(b.current?.querySelectorAll(`:scope > .ui-tgl__item:not(:disabled)`)??[]),n=t.indexOf(document.activeElement);if(n<0)return;let r=b.current?getComputedStyle(b.current).direction===`rtl`:!1,i=r?`ArrowLeft`:`ArrowRight`,a=r?`ArrowRight`:`ArrowLeft`,o=-1;e.key===i||e.key===`ArrowDown`?o=(n+1)%t.length:e.key===a||e.key===`ArrowUp`?o=(n-1+t.length)%t.length:e.key===`Home`?o=0:e.key===`End`&&(o=t.length-1),!(o<0)&&(e.preventDefault(),t[o].focus())},children:[(0,c.jsx)(`style`,{href:`ui-toggle-group`,precedence:`default`,children:d}),p.map(e=>{let t=y.includes(e.value),n=e.label??(e.icon?null:String(e.value)),r=n==null;return(0,c.jsxs)(`button`,{type:`button`,className:`ui-tgl__item`,"aria-pressed":t,"aria-label":e.ariaLabel,title:r?e.ariaLabel:void 0,"data-icon-only":r||void 0,disabled:e.disabled||i,tabIndex:e.value===T?0:-1,onFocus:()=>S(e.value),onClick:()=>C(e.value),children:[e.icon!=null&&(0,c.jsx)(`span`,{className:`ui-tgl__icon`,"aria-hidden":`true`,children:e.icon}),n!=null&&(0,c.jsx)(`span`,{className:`ui-tgl__label`,dir:`auto`,children:n})]},String(e.value))})]})}function u(e){return Array.isArray(e)?e.filter(e=>e!=null):e==null?[]:[e]}var d=`
/* Colors as variables – override them on .ui-tgl (see Theming in the docs) */
.ui-tgl {
  --ui-tgl-tray: var(--aui-subtle, #f0f0f0);
  --ui-tgl-pill: var(--aui-surface, #ffffff);
  --ui-tgl-pill-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.08), 0 2px 8px -2px rgba(0, 0, 0, 0.06);
  --ui-tgl-line: var(--aui-border, #e5e5e5);
  --ui-tgl-line-strong: #d4d4d4;
  --ui-tgl-chip: var(--aui-surface, #ffffff);
  --ui-tgl-fill: #f0f0f0;
  --ui-tgl-wash: rgba(0, 0, 0, 0.04);
  --ui-tgl-ink: var(--aui-ink, #171717);
  --ui-tgl-text: var(--aui-muted, #737373);
  --ui-tgl-hover-text: var(--aui-ink, #404040);
  --ui-tgl-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tgl-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  /* Size: md */
  --ui-tgl-h: 30px;
  --ui-tgl-px: 12px;
  --ui-tgl-fs: 13.5px;
  --ui-tgl-icon-size: 15px;
  --ui-tgl-gap: 8px;
  --ui-tgl-pad: 3px;
  --ui-tgl-r: calc(var(--aui-radius, 10px) + 1px);

  box-sizing: border-box;
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--ui-tgl-gap);
  max-width: 100%;
  min-width: 0;
  vertical-align: middle;
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--ui-tgl-fs);
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-tgl-text);
  -webkit-font-smoothing: antialiased;
}
.ui-tgl[data-size="sm"] { --ui-tgl-h: 26px; --ui-tgl-px: 10px; --ui-tgl-fs: 12.5px; --ui-tgl-icon-size: 14px; --ui-tgl-gap: 6px; --ui-tgl-pad: 2px; --ui-tgl-r: calc(var(--aui-radius, 10px) - 1px); }
.ui-tgl[data-size="lg"] { --ui-tgl-h: 36px; --ui-tgl-px: 16px; --ui-tgl-fs: 14px; --ui-tgl-icon-size: 16px; --ui-tgl-pad: 4px; --ui-tgl-r: calc(var(--aui-radius, 10px) + 3px); }
.ui-tgl[data-disabled] { opacity: 0.5; }
.ui-tgl *, .ui-tgl *::before, .ui-tgl *::after { box-sizing: border-box; }
/* Nothing to show – no empty track */
.ui-tgl:not(:has(> .ui-tgl__item)) { display: none; }

/* An item: the pressed fill is its own layer, so it can grow in from the middle */
.ui-tgl__item {
  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  gap: 6px;
  max-width: 100%;
  min-width: var(--ui-tgl-h);
  height: var(--ui-tgl-h);
  margin: 0;
  padding: 0 var(--ui-tgl-px);
  border: 0;
  border-radius: calc(var(--ui-tgl-r) - var(--ui-tgl-pad));
  background: transparent;
  color: inherit;
  font: inherit;
  white-space: nowrap;
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: color 200ms ease, background-color 160ms ease, box-shadow 160ms ease, transform 200ms var(--ui-tgl-ease);
}
.ui-tgl__item::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--ui-tgl-pill);
  box-shadow: var(--ui-tgl-pill-shadow);
  opacity: 0;
  transform: scale(0.86);
  pointer-events: none;
  transition: opacity 160ms ease, transform 320ms var(--ui-tgl-ease);
}
.ui-tgl__item[aria-pressed="true"] { color: var(--ui-tgl-ink); }
.ui-tgl__item[aria-pressed="true"]::before { opacity: 1; transform: none; }
.ui-tgl__item[data-icon-only] { padding: 0; width: var(--ui-tgl-h); }
.ui-tgl__item:active:not(:disabled) { transform: scale(0.96); }
.ui-tgl__item:disabled { opacity: 0.4; cursor: not-allowed; }
.ui-tgl[data-disabled] .ui-tgl__item:disabled { opacity: 1; }
.ui-tgl__item:focus-visible { outline: 2px solid var(--ui-tgl-focus); outline-offset: 2px; }
@media (hover: hover) {
  .ui-tgl__item:not([aria-pressed="true"]):not(:disabled):hover { color: var(--ui-tgl-hover-text); }
}

.ui-tgl__icon, .ui-tgl__label { position: relative; z-index: 1; }
.ui-tgl__icon { display: grid; flex: none; place-items: center; width: var(--ui-tgl-icon-size); height: var(--ui-tgl-icon-size); overflow: hidden; }
.ui-tgl__icon svg, .ui-tgl__icon img { display: block; width: 100%; height: 100%; object-fit: contain; }
/* Long labels end in … instead of pushing the row wider than its container */
.ui-tgl__label { min-width: 0; overflow: hidden; text-overflow: ellipsis; }

/* Tray (default): the light-gray track of the Segmented Control; it scrolls sideways if it doesn't fit */
.ui-tgl[data-variant="tray"] {
  flex-wrap: nowrap;
  gap: 0;
  padding: var(--ui-tgl-pad);
  overflow-x: auto;
  border-radius: var(--ui-tgl-r);
  background: var(--ui-tgl-tray);
  scrollbar-width: none;
}
.ui-tgl[data-variant="tray"]::-webkit-scrollbar { display: none; }
.ui-tgl[data-variant="tray"] .ui-tgl__item:focus-visible { outline-offset: -2px; }

/* Buttons: separate white chips with an edge; pressed ones sink into a gray fill. Many of them wrap */
.ui-tgl[data-variant="buttons"] .ui-tgl__item {
  border-radius: calc(var(--ui-tgl-r) - 2px);
  background: var(--ui-tgl-chip);
  box-shadow: inset 0 0 0 1px var(--ui-tgl-line), 0 1px 2px rgba(0, 0, 0, 0.04);
}
.ui-tgl[data-variant="buttons"] .ui-tgl__item::before { background: var(--ui-tgl-fill); box-shadow: inset 0 0 0 1px var(--ui-tgl-line-strong); }
.ui-tgl[data-variant="buttons"] .ui-tgl__item[aria-pressed="true"] { box-shadow: none; }
@media (hover: hover) {
  .ui-tgl[data-variant="buttons"] .ui-tgl__item:not([aria-pressed="true"]):not(:disabled):hover { background: var(--aui-subtle, #fafafa); box-shadow: inset 0 0 0 1px var(--ui-tgl-line-strong), 0 1px 2px rgba(0, 0, 0, 0.04); }
}

/* Touch screens: every item at least 36px tall */
@media (pointer: coarse) {
  .ui-tgl[data-size] { --ui-tgl-h: 36px; }
  .ui-tgl[data-size="lg"] { --ui-tgl-h: 40px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tgl__item, .ui-tgl__item::before { transition: none; }
  .ui-tgl__item:active:not(:disabled) { transform: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tgl {
  --ui-tgl-tray: var(--aui-subtle, #111113);
  --ui-tgl-pill: var(--aui-surface, #26262a);
  --ui-tgl-pill-shadow: 0 0 0 1px rgba(255, 255, 255, 0.06), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-tgl-line: var(--aui-border, #2a2a2e);
  --ui-tgl-line-strong: #3a3a3f;
  --ui-tgl-chip: var(--aui-surface, #161618);
  --ui-tgl-fill: #26262a;
  --ui-tgl-wash: rgba(255, 255, 255, 0.05);
  --ui-tgl-ink: var(--aui-ink, #ededed);
  --ui-tgl-text: var(--aui-muted, #8b8b92);
  --ui-tgl-hover-text: var(--aui-ink, #c8c8cc);
  --ui-tgl-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-tgl[data-variant="buttons"] .ui-tgl__item { box-shadow: inset 0 0 0 1px var(--ui-tgl-line); }
`,f=e=>(0,c.jsx)(n,{icon:e,size:15,strokeWidth:1.8}),p=[{value:`running`,label:`Running`},{value:`needs-you`,label:`Needs you`},{value:`done`,label:`Done`},{value:`failed`,label:`Failed`}],m=[{value:`bold`,icon:f(i),ariaLabel:`Bold`},{value:`italic`,icon:f(o),ariaLabel:`Italic`},{value:`code`,icon:f(r),ariaLabel:`Code`},{value:`list`,icon:f(a),ariaLabel:`List`}],h=[{value:`agent`,label:`Agent`},{value:`model`,label:`Model`},{value:`day`,label:`Day`}],g=[[`running`,`needs-you`,`failed`],[`needs-you`,`failed`],[`needs-you`],[`running`,`needs-you`]];function _(){let[e,t]=(0,s.useState)([`running`,`needs-you`]),[n,r]=(0,s.useState)([`bold`]),[i,a]=(0,s.useState)(`agent`),o=(0,s.useRef)([]),u=(0,s.useId)(),d=()=>{o.current.forEach(clearTimeout),o.current=[]};return(0,s.useEffect)(()=>(o.current=g.map((e,n)=>window.setTimeout(()=>t(e),1e3+n*1300)),d),[]),(0,c.jsx)(`div`,{className:`tgl-demo`,onPointerDownCapture:d,onKeyDownCapture:d,children:(0,c.jsxs)(`div`,{className:`tgl-demo__card`,children:[(0,c.jsxs)(`div`,{className:`tgl-demo__row`,children:[(0,c.jsx)(`span`,{className:`tgl-demo__label`,id:`${u}-status`,children:`Show runs`}),(0,c.jsx)(l,{items:p,value:e,onChange:t,variant:`buttons`,"aria-labelledby":`${u}-status`})]}),(0,c.jsxs)(`div`,{className:`tgl-demo__row`,children:[(0,c.jsx)(`span`,{className:`tgl-demo__label`,id:`${u}-format`,children:`Prompt formatting`}),(0,c.jsx)(l,{items:m,value:n,onChange:r,size:`sm`,"aria-labelledby":`${u}-format`})]}),(0,c.jsxs)(`div`,{className:`tgl-demo__row`,children:[(0,c.jsx)(`span`,{className:`tgl-demo__label`,id:`${u}-group`,children:`Group by · press again for none`}),(0,c.jsx)(l,{type:`single`,items:h,value:i,onChange:a,size:`sm`,"aria-labelledby":`${u}-group`})]})]})})}export{_ as default};
export { l as __InnerComponent };

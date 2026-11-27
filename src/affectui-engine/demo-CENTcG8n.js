import{t as e}from"./react-BkAXpnfr.js";import{t}from"./jsx-runtime-CTsRTJUX.js";/* empty css             */var n=e(),r=t();function i({width:e=`100%`,height:t=12,radius:n,line:i,className:a,style:s,...c}){let l=(0,r.jsx)(`span`,{...i?{}:c,className:[`ui-skl`,i?null:a].filter(Boolean).join(` `),style:{width:e,height:t,borderRadius:n,...i?null:s},"aria-hidden":`true`});return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(`style`,{href:`ui-skeleton`,precedence:`default`,children:o}),i?(0,r.jsx)(`span`,{...c,className:[`ui-skl__line`,a].filter(Boolean).join(` `),style:{height:i===!0?`1lh`:i,...s},"aria-hidden":`true`,children:l}):l]})}function a({label:e=`Loading`,className:t,children:n,...i}){return(0,r.jsxs)(`div`,{...i,className:[`ui-skl-loading`,t].filter(Boolean).join(` `),role:`status`,"aria-busy":`true`,"aria-label":e,children:[(0,r.jsx)(`style`,{href:`ui-skeleton`,precedence:`default`,children:o}),n]})}var o=`
/* Colors and motion as variables – override them on .ui-skl (see Theming in the docs) */
.ui-skl {
  --ui-skl-fill: #efefef;
  --ui-skl-sheen: rgba(255, 255, 255, 0.8);
  --ui-skl-speed: 1.6s;
  --ui-skl-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  position: relative;
  display: block;
  flex: none;
  box-sizing: border-box;
  max-width: 100%;
  overflow: hidden;
  border-radius: var(--aui-radius-sm, 6px);
  background: var(--ui-skl-fill);
}
/* The sheen: every skeleton sweeps at the same time, so a whole list breathes as one */
.ui-skl::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, var(--ui-skl-sheen), transparent);
  translate: -100% 0;
  animation: ui-skl-sweep var(--ui-skl-speed) var(--ui-skl-ease) infinite;
}
@keyframes ui-skl-sweep { 60%, 100% { translate: 100% 0; } }

/* line: a box one text line tall, the shape centered in it */
.ui-skl__line { display: flex; align-items: center; min-width: 0; max-width: 100%; }

/* The wrapper fades in a beat late – a load under 150ms never shows the skeletons at all */
.ui-skl-loading { --ui-skl-delay: 150ms; animation: ui-skl-in 300ms ease var(--ui-skl-delay) both; }
@keyframes ui-skl-in { from { opacity: 0; } }

@media (prefers-reduced-motion: reduce) {
  .ui-skl::after { display: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-skl {
  --ui-skl-fill: #242428;
  --ui-skl-sheen: rgba(255, 255, 255, 0.05);
}
`,s=[{id:`research`,title:`Summarize competitor pricing pages`,meta:`Research agent · 14 sources`,time:`2m`,color:`rgba(0, 96, 226, 0.78)`},{id:`triage`,title:`Triage new support tickets`,meta:`Support agent · 23 tickets`,time:`8m`,color:`rgba(166, 81, 240, 0.85)`},{id:`review`,title:`Review pull request #482`,meta:`Code agent · 6 files`,time:`21m`,color:`rgba(19, 179, 160, 0.9)`},{id:`digest`,title:`Draft the weekly product digest`,meta:`Writer agent · 1 draft`,time:`1h`,color:`rgba(242, 138, 46, 0.9)`},{id:`sync`,title:`Sync CRM contacts`,meta:`Ops agent · 312 records`,time:`3h`,color:`rgba(95, 200, 138, 0.95)`}],c=[[212,136],[164,124],[176,104],[196,112],[128,128]],l=e=>{let t=0;for(let n of e)t=t*31+n.charCodeAt(0)>>>0;for(let e=0;e<64;e++){let n=t>>e%26&63,r=[0,1,2].flatMap(e=>{let t=n>>e*2&1;return[t,n>>e*2+1&1,t]});if(r.filter(Boolean).length>=5)return r;t=t*1103515245+12345>>>0}return[1,0,1,0,1,0,1,0,1]};function u({id:e,color:t}){return(0,r.jsx)(`span`,{className:`skd-mark`,style:{"--skd-mark":t},"aria-hidden":!0,children:l(e).map((e,t)=>(0,r.jsx)(`i`,{"data-on":e?``:void 0},t))})}function d(){let[e,t]=(0,n.useState)(!0);return(0,r.jsx)(`div`,{className:`skd-demo skd-demo--classic`,children:(0,r.jsx)(`div`,{className:`skd-demo__tray`,children:(0,r.jsxs)(`section`,{className:`skd-democ skd-demo__card`,"aria-label":`Recent runs`,children:[(0,r.jsxs)(`header`,{className:`skd-democ__head`,children:[(0,r.jsx)(`h3`,{children:`Recent runs`}),(0,r.jsx)(`div`,{className:`skd-toggle`,role:`group`,"aria-label":`Preview state`,children:[`Data`,`Loading`].map(n=>(0,r.jsx)(`button`,{type:`button`,"aria-pressed":n===`Loading`===e,className:`skd-toggle__opt`,onClick:()=>t(n===`Loading`),children:n},n))})]}),e?(0,r.jsx)(a,{label:`Loading runs`,className:`skd-list`,children:c.map(([e,t],n)=>(0,r.jsxs)(`div`,{className:`skd-row`,children:[(0,r.jsx)(i,{width:16,height:16,radius:4,className:`skd-row__mark`}),(0,r.jsxs)(`span`,{className:`skd-row__text`,children:[(0,r.jsx)(`span`,{className:`skd-row__title`,children:(0,r.jsx)(i,{line:!0,width:e,height:10})}),(0,r.jsx)(`span`,{className:`skd-row__meta`,children:(0,r.jsx)(i,{line:!0,width:t,height:8})})]}),(0,r.jsx)(`span`,{className:`skd-row__time`,children:(0,r.jsx)(i,{line:!0,width:20,height:8})})]},n))}):(0,r.jsx)(`div`,{className:`skd-list`,children:s.map(e=>(0,r.jsxs)(`div`,{className:`skd-row`,children:[(0,r.jsx)(`span`,{className:`skd-row__mark`,children:(0,r.jsx)(u,{id:e.id,color:e.color})}),(0,r.jsxs)(`span`,{className:`skd-row__text`,children:[(0,r.jsx)(`span`,{className:`skd-row__title`,children:e.title}),(0,r.jsx)(`span`,{className:`skd-row__meta`,children:e.meta})]}),(0,r.jsx)(`span`,{className:`skd-row__time`,children:e.time})]},e.id))})]})})})}export{d as default};
export { i as __InnerComponent };

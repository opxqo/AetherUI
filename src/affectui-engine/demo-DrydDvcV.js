import{t as e}from"./react-BkAXpnfr.js";import{t}from"./jsx-runtime-CTsRTJUX.js";/* empty css             */var n=e(),r=t();function i({label:e,hint:t,error:i,required:c=!1,optional:l=!1,counter:u,disabled:d=!1,htmlFor:f,className:p,children:m,...h}){let g=(0,n.useId)(),_=typeof m==`function`?null:(0,n.isValidElement)(m)?m:null,v=_?.props??{},y=typeof v.id==`string`&&v.id||f||`${g}-control`,b=`${g}-label`,x=`${g}-message`,S=`${g}-count`,C=!!i,w=o(i)?i:o(t)?t:null,T=o(u),E=[typeof v[`aria-describedby`]==`string`?v[`aria-describedby`]:null,w?x:null,T?S:null].filter(Boolean).join(` `)||void 0,D={id:y,"aria-describedby":E,"aria-invalid":C||void 0,"aria-required":c||void 0,labelId:b,disabled:d||void 0},O=null;if(typeof m==`function`)O=m(D);else if(_){let t=typeof _.type==`string`?_.type:null,r=t!==null&&a.includes(t),i=v[`aria-label`]!=null||v[`aria-labelledby`]!=null;O=(0,n.cloneElement)(_,{id:y,"aria-describedby":E,"aria-invalid":C||v[`aria-invalid`]||void 0,"aria-required":c||v[`aria-required`]||void 0,...r&&c?{required:!0}:null,...t!==null&&!r&&!i&&e!=null?{"aria-labelledby":b}:null,...d?{disabled:!0}:null})}return(0,r.jsxs)(`div`,{...h,className:[`ui-fld`,p].filter(Boolean).join(` `),"data-invalid":C||void 0,"data-disabled":d||void 0,children:[(0,r.jsx)(`style`,{href:`ui-form-field`,precedence:`default`,children:s}),e!=null&&(0,r.jsxs)(`div`,{className:`ui-fld__head`,children:[(0,r.jsxs)(`label`,{className:`ui-fld__label`,id:b,htmlFor:y,children:[e,c&&(0,r.jsx)(`span`,{className:`ui-fld__required`,"aria-hidden":`true`,children:`*`})]}),l&&!c&&(0,r.jsx)(`span`,{className:`ui-fld__optional`,children:`Optional`})]}),O,(w||T)&&(0,r.jsxs)(`div`,{className:`ui-fld__foot`,children:[(0,r.jsx)(`p`,{className:`ui-fld__message`,id:x,dir:`auto`,"aria-live":o(i)?`polite`:void 0,children:w},o(i)?`error`:`hint`),T&&(0,r.jsx)(`span`,{className:`ui-fld__count`,id:S,children:u})]})]})}var a=[`input`,`select`,`textarea`],o=e=>e!=null&&typeof e!=`boolean`&&e!==``,s=`
/* Colors and motion as variables – override them on .ui-fld (see Theming in the docs) */
.ui-fld {
  --ui-fld-ink: var(--aui-ink, #171717);
  --ui-fld-muted: var(--aui-muted, #8f8f8f);
  --ui-fld-faint: var(--aui-placeholder, #b5b5b5);
  --ui-fld-danger: var(--aui-danger, #c4320a);
  --ui-fld-ease: cubic-bezier(0.22, 1, 0.36, 1);

  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  color: var(--ui-fld-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-fld[data-disabled] { opacity: 0.55; }

.ui-fld__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; padding: 0 2px; }
.ui-fld__label { min-width: 0; font-size: 13px; font-weight: 500; color: var(--ui-fld-ink); overflow-wrap: anywhere; cursor: default; }
/* The required mark: quiet, right after the last word */
.ui-fld__required { margin-inline-start: 2px; color: var(--ui-fld-muted); font-weight: 400; white-space: nowrap; }
.ui-fld__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-fld-muted); }

/* Under the control: the hint, or the error in its place, and the count */
.ui-fld__foot { display: flex; align-items: flex-start; gap: 12px; min-width: 0; padding: 0 2px; }
.ui-fld__message {
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: 12.5px;
  line-height: 17px;
  color: var(--ui-fld-muted);
  overflow-wrap: anywhere;
  animation: ui-fld-message 260ms var(--ui-fld-ease);
}
.ui-fld[data-invalid] .ui-fld__message { color: var(--ui-fld-danger); }
.ui-fld__count { flex: none; margin-inline-start: auto; font-size: 12px; line-height: 17px; font-variant-numeric: tabular-nums; color: var(--ui-fld-faint); white-space: nowrap; }

@keyframes ui-fld-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-fld__message { animation-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-fld {
  --ui-fld-ink: var(--aui-ink, #ededed);
  --ui-fld-muted: var(--aui-muted, #8b8b92);
  --ui-fld-faint: var(--aui-placeholder, #5c5c63);
  --ui-fld-danger: var(--aui-danger, #ff8a7a);
}
`,c=[`Claude Sonnet`,`Claude Opus`,`Claude Haiku`];function l(){let[e,t]=(0,n.useState)(`Release notes writer`),[a,o]=(0,n.useState)(`140`),[s,l]=(0,n.useState)(`Summarise merged pull requests for the changelog.`),u=Number(a),d=a.trim()===``?`Enter an amount.`:!Number.isFinite(u)||u<0?`Use a number, like 40.`:u>100?`Your plan allows up to $100 per run.`:void 0;return(0,r.jsx)(`div`,{className:`fld-demo`,children:(0,r.jsx)(`div`,{className:`fld-demo__tray`,children:(0,r.jsxs)(`form`,{className:`fld-demo__card`,onSubmit:e=>e.preventDefault(),noValidate:!0,children:[(0,r.jsx)(i,{label:`Agent name`,required:!0,counter:`${e.length}/40`,children:(0,r.jsx)(`input`,{className:`fld-demo__input`,value:e,maxLength:40,onChange:e=>t(e.target.value)})}),(0,r.jsx)(i,{label:`Model`,hint:`Opus thinks longer and costs more.`,children:(0,r.jsx)(`select`,{className:`fld-demo__input fld-demo__select`,defaultValue:c[0],children:c.map(e=>(0,r.jsx)(`option`,{children:e},e))})}),(0,r.jsx)(i,{label:`Budget per run`,hint:`In US dollars – the run stops once it's spent.`,error:d,children:(0,r.jsx)(`input`,{className:`fld-demo__input`,inputMode:`decimal`,value:a,onChange:e=>o(e.target.value)})}),(0,r.jsx)(i,{label:`Brief`,optional:!0,counter:`${s.length}/280`,children:(0,r.jsx)(`textarea`,{className:`fld-demo__input fld-demo__area`,rows:2,value:s,maxLength:280,onChange:e=>l(e.target.value)})})]})})})}export{l as default};
export { i as __InnerComponent };

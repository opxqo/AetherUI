import{t as e}from"./react-BkAXpnfr.js";import{t}from"./jsx-runtime-CTsRTJUX.js";import{t as n}from"./Copy01Icon-DrPxamgF.js";import{t as r}from"./FilterHorizontalIcon-BD-jVvJt.js";import{t as i}from"./MoreHorizontalIcon-CBUy2huH.js";import{t as a}from"./PinIcon-B5iNHNfk.js";import{t as o}from"./RefreshIcon-C_kyWUfS.js";import{t as s}from"./Search01Icon-uevAzKav.js";import{t as c}from"./Share08Icon-DusrLy2E.js";import{t as l}from"./ThumbsUpIcon-B82gm2BX.js";import{t as u}from"./Tick02Icon-BZZvPScA.js";import{t as d}from"./component-CGNW6T9I.js";/* empty css             */var f=e(),p=t(),m=300,h=120,g={current:null,warmUntil:0};function _({content:e,shortcut:t,children:n,side:r=`top`,align:i=`center`,offset:a=6,delay:o=500,disabled:s,open:c,onOpenChange:l,className:u}){let d=(0,f.useId)(),_=`${d}-tip`,S=`${d}-keys`,C=(0,f.useRef)(null),w=(0,f.useRef)(null),T=(0,f.useRef)(0),E=(0,f.useRef)(!1),[D,O]=(0,f.useState)(!1),[k,A]=(0,f.useState)(!1),[j,M]=(0,f.useState)(!1),N=e==null||typeof e==`boolean`||e===``,P=!s&&!N&&(c??D),F=(0,f.useRef)(()=>{});F.current=e=>{window.clearTimeout(T.current),c===void 0&&O(e),e!==P&&l?.(e)};let I=(0,f.useRef)({close:()=>F.current(!1)}),L=e=>{window.clearTimeout(T.current);let t=C.current;if(s||N||E.current||!t||t.getAttribute(`aria-expanded`)===`true`)return;let n=g.current&&g.current!==I.current||Date.now()<g.warmUntil;e||n?(A(!!n),F.current(!0)):T.current=window.setTimeout(()=>{A(!1),F.current(!0)},Math.max(0,o))},R=(e=!1)=>{window.clearTimeout(T.current),e?T.current=window.setTimeout(()=>F.current(!1),h):F.current(!1)};if((0,f.useEffect)(()=>{if(!P)return;let t=I.current;g.current&&g.current!==t&&g.current.close(),g.current=t;let n=C.current,r=(n?.getAttribute(`aria-label`)||n?.textContent||``).trim();return M(typeof e==`string`&&e.trim()===r),()=>{g.current===t&&(g.current=null,g.warmUntil=Date.now()+m)}},[P]),(0,f.useEffect)(()=>()=>window.clearTimeout(T.current),[]),(0,f.useLayoutEffect)(()=>{let e=w.current;if(!P||!e)return;v(e);let t=()=>{let t=C.current;t&&b(e,t,r,i,a)};t(),window.addEventListener(`resize`,t),window.addEventListener(`scroll`,t,!0);let n=typeof ResizeObserver>`u`?null:new ResizeObserver(t);return n?.observe(e),()=>{window.removeEventListener(`resize`,t),window.removeEventListener(`scroll`,t,!0),n?.disconnect(),y(e)}},[P,r,i,a]),(0,f.useEffect)(()=>{if(!P)return;let e=e=>{e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),e.stopPropagation(),E.current=!0,F.current(!1))};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[P]),!(0,f.isValidElement)(n))return(0,p.jsx)(p.Fragment,{children:n});let z=n.props,B=(e,t)=>z[e]?.(t),V=(e,t)=>n=>{B(e,n),n.defaultPrevented||t(n)},H=[z[`aria-describedby`],P&&(j?t?S:null:_)].filter(Boolean).join(` `)||void 0,U=(0,f.cloneElement)(n,{ref:e=>{C.current=e;let t=z.ref;typeof t==`function`?t(e):t&&(t.current=e)},"aria-describedby":H,onPointerEnter:V(`onPointerEnter`,e=>{e.pointerType!==`touch`&&L(!1)}),onPointerLeave:V(`onPointerLeave`,e=>{E.current=!1,e.pointerType!==`touch`&&R(!0)}),onPointerDown:V(`onPointerDown`,()=>{E.current=!0,R()}),onClick:V(`onClick`,()=>{E.current=!0,R()}),onFocus:V(`onFocus`,e=>{let t=!0;try{t=e.currentTarget.matches(`:focus-visible`)}catch{}t&&L(!0)}),onBlur:V(`onBlur`,()=>{E.current=!1,R()})});return(0,p.jsxs)(p.Fragment,{children:[U,P&&(0,p.jsxs)(`span`,{ref:w,id:_,role:`tooltip`,className:[`ui-tip`,u].filter(Boolean).join(` `),popover:`manual`,"data-side":r,"data-instant":k||void 0,onPointerEnter:()=>window.clearTimeout(T.current),onPointerLeave:()=>R(!0),children:[(0,p.jsx)(`style`,{href:`ui-tooltip`,precedence:`default`,children:x}),(0,p.jsx)(`span`,{className:`ui-tip__text`,dir:`auto`,children:e}),t&&(0,p.jsx)(`kbd`,{className:`ui-tip__keys`,id:S,children:t})]})]})}function v(e){`showPopover`in e&&!e.matches(`:popover-open`)&&e.showPopover()}function y(e){`hidePopover`in e&&e.isConnected&&e.matches(`:popover-open`)&&e.hidePopover()}function b(e,t,n,r,i){let a=t.getBoundingClientRect(),o=document.documentElement.clientWidth||window.innerWidth,s=window.innerHeight,c=e.offsetWidth,l=e.offsetHeight,u={bottom:s-a.bottom-i-8,top:a.top-i-8,right:o-a.right-i-8,left:a.left-i-8},d={top:`bottom`,bottom:`top`,left:`right`,right:`left`},f=n;u[f]<(f===`top`||f===`bottom`?l:c)&&u[d[f]]>u[f]&&(f=d[f]),(f===`left`||f===`right`)&&u[f]<c&&(f=u.top>=l||u.top>=u.bottom?`top`:`bottom`);let p=getComputedStyle(t).direction===`rtl`,m=(f===`top`||f===`bottom`)&&p&&r!==`center`?r===`start`?`end`:`start`:r,h,g;f===`top`||f===`bottom`?(h=f===`bottom`?a.bottom+i:a.top-i-l,g=m===`start`?a.left:m===`end`?a.right-c:a.left+a.width/2-c/2,g=Math.min(Math.max(8,g),o-8-c)):(g=f===`right`?a.right+i:a.left-i-c,h=m===`start`?a.top:m===`end`?a.bottom-l:a.top+a.height/2-l/2,h=Math.min(Math.max(8,h),Math.max(8,s-8-l))),e.style.top=`${Math.round(h)}px`,e.style.left=`${Math.round(g)}px`,e.dataset.side=f}var x=`
/* Colors and motion as variables – override them on .ui-tip (see Theming in the docs) */
.ui-tip {
  --ui-tip-bg: #171717;
  --ui-tip-ink: #ffffff;
  --ui-tip-muted: rgba(255, 255, 255, 0.72);
  --ui-tip-key: rgba(255, 255, 255, 0.14);
  --ui-tip-shadow: 0 8px 20px -8px rgba(0, 0, 0, 0.32), 0 2px 6px -2px rgba(0, 0, 0, 0.12);
  --ui-tip-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A small dark label in the top layer – it fits its text and wraps at 240px */
  position: fixed;
  inset: auto;
  z-index: 1001;
  display: flex;
  align-items: center;
  gap: 8px;
  box-sizing: border-box;
  width: max-content;
  max-width: min(240px, calc(100vw - 16px));
  margin: 0;
  padding: 5px 9px;
  border: 0;
  border-radius: var(--aui-radius-sm, 8px);
  background: var(--ui-tip-bg);
  box-shadow: var(--ui-tip-shadow);
  color: var(--ui-tip-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 12.5px;
  line-height: 18px;
  font-weight: 500;
  letter-spacing: -0.005em;
  text-align: start;
  white-space: normal;
  overflow: visible;
  -webkit-font-smoothing: antialiased;
  animation: ui-tip-in 160ms var(--ui-tip-ease) both;
}
.ui-tip::backdrop { display: none; }
.ui-tip__text { min-width: 0; overflow-wrap: anywhere; }
/* The shortcut: a small key chip, never broken across lines */
.ui-tip__keys {
  flex: none;
  align-self: center;
  margin: 0 -3px 0 0;
  padding: 0 5px;
  border-radius: 4px;
  background: var(--ui-tip-key);
  font: inherit;
  font-size: 11px;
  line-height: 16px;
  font-feature-settings: "tnum";
  letter-spacing: 0.02em;
  color: var(--ui-tip-muted);
  white-space: nowrap;
}

/* It drifts in 3px from the trigger's side; a neighbour in the skip-delay window shows at once */
.ui-tip[data-side="bottom"] { animation-name: ui-tip-in-down; }
.ui-tip[data-side="left"] { animation-name: ui-tip-in-left; }
.ui-tip[data-side="right"] { animation-name: ui-tip-in-right; }
.ui-tip[data-instant] { animation: none; }
@keyframes ui-tip-in { from { opacity: 0; transform: translateY(3px); } }
@keyframes ui-tip-in-down { from { opacity: 0; transform: translateY(-3px); } }
@keyframes ui-tip-in-left { from { opacity: 0; transform: translateX(3px); } }
@keyframes ui-tip-in-right { from { opacity: 0; transform: translateX(-3px); } }

/* Touch screens (a tablet with a mouse or pen): a little larger type */
@media (pointer: coarse) {
  .ui-tip { padding: 6px 10px; font-size: 13.5px; line-height: 20px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tip { animation: none; }
}

/* Dark mode: a light label – follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tip {
  --ui-tip-bg: #fafafa;
  --ui-tip-ink: #171717;
  --ui-tip-muted: rgba(0, 0, 0, 0.6);
  --ui-tip-key: rgba(0, 0, 0, 0.07);
  --ui-tip-shadow: 0 8px 20px -8px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.06);
  color-scheme: dark;
}
`,S=`Summarise last week's support tickets and draft replies for the billing team`;function C(){let e=(0,f.useRef)(null),[t,m]=(0,f.useState)(!1),[h,g]=(0,f.useState)(!0),[v,y]=(0,f.useState)(!1),[b,x]=(0,f.useState)(!0);return(0,f.useLayoutEffect)(()=>{e.current?.closest(`.card__preview`)&&x(!1)},[]),(0,f.useEffect)(()=>{if(!v)return;let e=setTimeout(()=>y(!1),1600);return()=>clearTimeout(e)},[v]),(0,p.jsx)(`div`,{ref:e,className:`tip-demo`,children:(0,p.jsxs)(`section`,{className:`tip-demo__card tip-demo--classic`,"aria-label":`Run`,children:[(0,p.jsxs)(`div`,{className:`tip-demo__head`,children:[(0,p.jsx)(_,{content:S,side:`bottom`,align:`start`,children:(0,p.jsx)(`button`,{type:`button`,className:`tip-demo__title`,children:S})}),(0,p.jsxs)(`div`,{className:`tip-demo__tools`,role:`group`,"aria-label":`Run tools`,children:[(0,p.jsx)(_,{content:`Search runs`,shortcut:`⌘K`,side:`bottom`,open:b||void 0,onOpenChange:e=>!e&&x(!1),children:(0,p.jsx)(d,{size:`sm`,variant:`secondary`,icon:s,label:`Search runs`,title:``})}),(0,p.jsx)(_,{content:`Filter`,shortcut:`F`,side:`bottom`,children:(0,p.jsx)(d,{size:`sm`,variant:`secondary`,icon:r,label:`Filter`,title:``})}),(0,p.jsx)(_,{content:`Pin run`,shortcut:`P`,side:`bottom`,children:(0,p.jsx)(d,{size:`sm`,variant:`secondary`,icon:a,label:`Pin run`,title:``,pressed:t,onClick:()=>m(e=>!e)})}),(0,p.jsx)(_,{content:`Share`,shortcut:`⇧⌘S`,side:`bottom`,children:(0,p.jsx)(d,{size:`sm`,variant:`secondary`,icon:c,label:`Share`,title:``})})]})]}),(0,p.jsxs)(`div`,{className:`tip-demo__reply`,children:[(0,p.jsx)(`p`,{className:`tip-demo__text`,children:`Summarised 14 support tickets – three mention the export timeout, so I drafted a reply and opened a fix in billing-api.`}),(0,p.jsxs)(`div`,{className:`tip-demo__actions`,role:`group`,"aria-label":`Reply actions`,children:[(0,p.jsx)(_,{content:v?`Copied`:`Copy`,shortcut:`⌘C`,children:(0,p.jsx)(d,{size:`sm`,icon:v?u:n,label:v?`Copied`:`Copy`,title:``,onClick:()=>y(!0)})}),(0,p.jsx)(_,{content:`Good answer – the agent keeps this reply as an example for similar tickets`,children:(0,p.jsx)(d,{size:`sm`,icon:l,label:`Good answer`,title:``,pressed:h,onClick:()=>g(e=>!e)})}),(0,p.jsx)(_,{content:`Regenerate`,shortcut:`⌘R`,children:(0,p.jsx)(d,{size:`sm`,icon:o,label:`Regenerate`,title:``})}),(0,p.jsx)(_,{content:`More`,children:(0,p.jsx)(d,{size:`sm`,icon:i,label:`More`,title:``})})]})]})]})})}export{C as default};
export { d as __InnerComponent };

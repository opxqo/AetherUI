import{t as e}from"./react-BkAXpnfr.js";import{t}from"./jsx-runtime-CTsRTJUX.js";import{t as n}from"./HugeiconsIcon-C2cDExRS.js";import{t as r}from"./CodeIcon-D_1ATyfx.js";import{t as i}from"./Csv01Icon-Ds3OtOdC.js";import{t as a}from"./Globe02Icon-jOAiZzRC.js";import{t as o}from"./Image01Icon-f2njTfyB.js";import{t as s}from"./Pdf01Icon-BQai0-Yi.js";import{t as c}from"./demo-BL0rLgdd.js";var l=e(),u=t();function d({orientation:e=`vertical`,type:t=`hover`,fade:n=!1,maxHeight:r,viewportRef:i,onScroll:a,className:o,style:s,children:c,"aria-label":d,"aria-labelledby":m,ref:h,...g}){let _=(0,l.useRef)(null),v=(0,l.useRef)(null),y=(0,l.useRef)(null),b=(0,l.useRef)({y:null,x:null}),x=(0,l.useRef)(0),S=(0,l.useRef)(null),[C,w]=(0,l.useState)(!1),T=e!==`horizontal`,E=e!==`vertical`,D=(0,l.useCallback)(()=>{let e=v.current,t=_.current;if(!e||!t)return;let n=getComputedStyle(t),r=n.direction===`rtl`,i=parseFloat(n.getPropertyValue(`--ui-sa-fade`))||28,a={y:T&&e.scrollHeight-e.clientHeight>1,x:E&&e.scrollWidth-e.clientWidth>1};for(let n of[`y`,`x`]){t.toggleAttribute(`data-scroll-${n}`,a[n]);let o=b.current[n],s=o?.parentElement;if(!a[n]||!o||!s)continue;let c=n===`y`?e.clientHeight:e.clientWidth,l=n===`y`?e.scrollHeight:e.scrollWidth,u=Math.abs(n===`y`?e.scrollTop:e.scrollLeft),d=n===`y`?s.clientHeight:s.clientWidth,f=Math.max(Math.min(24,d),Math.round(d*c/l)),p=l-c>0?(d-f)*Math.min(u,l-c)/(l-c):0;n===`y`?(o.style.height=`${f}px`,o.style.transform=`translate3d(0, ${p}px, 0)`):(o.style.width=`${f}px`,o.style.transform=`translate3d(${r?-p:p}px, 0, 0)`);let m=l-c-u;t.style.setProperty(`--ui-sa-${n}-start`,`${Math.min(u,i)}px`),t.style.setProperty(`--ui-sa-${n}-end`,`${Math.min(Math.max(m,0),i)}px`)}a.y||(t.style.setProperty(`--ui-sa-y-start`,`0px`),t.style.setProperty(`--ui-sa-y-end`,`0px`)),a.x||(t.style.setProperty(`--ui-sa-x-start`,`0px`),t.style.setProperty(`--ui-sa-x-end`,`0px`)),w(a.x||a.y)},[E,T]);(0,l.useLayoutEffect)(()=>{if(D(),typeof ResizeObserver>`u`)return;let e=new ResizeObserver(()=>D());return v.current&&e.observe(v.current),y.current&&e.observe(y.current),()=>e.disconnect()},[D]),(0,l.useEffect)(()=>()=>window.clearTimeout(x.current),[]);let O=e=>{D();let t=_.current;t&&(t.setAttribute(`data-scrolling`,``),window.clearTimeout(x.current),x.current=window.setTimeout(()=>t.removeAttribute(`data-scrolling`),800)),a?.(e)},k=e=>t=>{let n=v.current,r=b.current[e],i=r?.parentElement;if(t.button!==0||!n||!r||!i)return;t.preventDefault(),t.stopPropagation();let a=i.getBoundingClientRect(),o=e===`y`?a.height/(i.offsetHeight||1):a.width/(i.offsetWidth||1),s=e===`y`?i.clientHeight:i.clientWidth,c=e===`y`?r.offsetHeight:r.offsetWidth,l=e===`y`?n.scrollHeight-n.clientHeight:n.scrollWidth-n.clientWidth;S.current={axis:e,from:e===`y`?t.clientY:t.clientX,start:e===`y`?n.scrollTop:n.scrollLeft,per:l/Math.max(1,s-c)/(o||1)},r.setPointerCapture(t.pointerId),_.current?.setAttribute(`data-dragging`,``)},A=e=>{let t=S.current,n=v.current;if(!t||!n)return;let r=((t.axis===`y`?e.clientY:e.clientX)-t.from)*t.per;t.axis===`y`?n.scrollTop=t.start+r:n.scrollLeft=t.start+r},j=()=>{S.current=null,_.current?.removeAttribute(`data-dragging`)},M=e=>t=>{let n=v.current,r=b.current[e];if(t.button!==0||!n||!r||t.target===r)return;t.preventDefault();let i=r.getBoundingClientRect(),a=e===`y`?t.clientY<i.top:getComputedStyle(n).direction===`rtl`?t.clientX>i.right:t.clientX<i.left,o=(e===`y`?n.clientHeight:n.clientWidth)*.9*(a?-1:1),s=e===`x`&&getComputedStyle(n).direction===`rtl`?-1:1,c=!window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches;n.scrollBy({[e===`y`?`top`:`left`]:o*s,behavior:c?`smooth`:`auto`})},N=(0,l.useCallback)(e=>{v.current=e,f(i,e)},[i]),P=(0,l.useCallback)(e=>{_.current=e,f(h,e)},[h]),F=e=>(0,u.jsx)(`div`,{className:`ui-sa__bar`,"data-axis":e,"aria-hidden":`true`,onPointerDown:M(e),children:(0,u.jsx)(`div`,{className:`ui-sa__thumb`,ref:t=>{b.current[e]=t},onPointerDown:k(e),onPointerMove:A,onPointerUp:j,onPointerCancel:j,onLostPointerCapture:j})});return(0,u.jsxs)(`div`,{ref:P,className:[`ui-sa`,o].filter(Boolean).join(` `),"data-orientation":e,"data-type":t,"data-fade":n?``:void 0,style:r==null?s:{maxHeight:r,...s},...g,children:[(0,u.jsx)(`style`,{href:`ui-scroll-area`,precedence:`default`,children:p}),(0,u.jsx)(`div`,{ref:N,className:`ui-sa__viewport`,tabIndex:C?0:void 0,role:d||m?`region`:void 0,"aria-label":d,"aria-labelledby":m,onScroll:O,children:(0,u.jsx)(`div`,{ref:y,className:`ui-sa__content`,children:c})}),T&&F(`y`),E&&F(`x`)]})}function f(e,t){typeof e==`function`?e(t):e&&(e.current=t)}var p=`
/* The fades' lengths animate as you near an end */
@property --ui-sa-y-start { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-sa-y-end { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-sa-x-start { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-sa-x-end { syntax: "<length>"; inherits: true; initial-value: 0px; }

/* Colors and sizes as variables – override them on .ui-sa (see Theming in the docs) */
.ui-sa {
  --ui-sa-thumb: rgba(0, 0, 0, 0.22);
  --ui-sa-thumb-hover: rgba(0, 0, 0, 0.36);
  --ui-sa-thumb-active: rgba(0, 0, 0, 0.48);
  --ui-sa-size: 6px;
  --ui-sa-size-hover: 8px;
  --ui-sa-inset: 2px;
  --ui-sa-fade: 28px;
  --ui-sa-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-sa-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A column, so a height or max-height on the box is what the viewport fills */
  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}
.ui-sa *, .ui-sa *::before, .ui-sa *::after { box-sizing: border-box; }

/* The element that scrolls: the browser's own scrolling, its bar hidden – ours is drawn on top */
.ui-sa__viewport {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  border-radius: inherit;
  overflow: hidden;
  overscroll-behavior: contain;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}
.ui-sa__viewport::-webkit-scrollbar { display: none; }
.ui-sa[data-orientation="vertical"] > .ui-sa__viewport { overflow-y: auto; }
.ui-sa[data-orientation="horizontal"] > .ui-sa__viewport { overflow-x: auto; }
.ui-sa[data-orientation="both"] > .ui-sa__viewport { overflow: auto; }
.ui-sa__viewport:focus { outline: none; }
/* Inside the box, so no card edge or overflow cuts it */
.ui-sa__viewport:focus-visible { outline: 2px solid var(--ui-sa-focus); outline-offset: -2px; }

/* Sideways the content keeps its natural width, so a wide row really overflows; text still wraps at the box */
.ui-sa:not([data-orientation="vertical"]) .ui-sa__content { min-width: fit-content; }

/* Soft fades where there is more – a mask, so it works on any background */
.ui-sa[data-fade][data-scroll-y] > .ui-sa__viewport {
  -webkit-mask-image: linear-gradient(to bottom, transparent, #000 var(--ui-sa-y-start), #000 calc(100% - var(--ui-sa-y-end)), transparent);
  mask-image: linear-gradient(to bottom, transparent, #000 var(--ui-sa-y-start), #000 calc(100% - var(--ui-sa-y-end)), transparent);
}
.ui-sa[data-fade][data-scroll-x]:not([data-scroll-y]) > .ui-sa__viewport {
  -webkit-mask-image: linear-gradient(to right, transparent, #000 var(--ui-sa-x-start), #000 calc(100% - var(--ui-sa-x-end)), transparent);
  mask-image: linear-gradient(to right, transparent, #000 var(--ui-sa-x-start), #000 calc(100% - var(--ui-sa-x-end)), transparent);
}
.ui-sa[data-fade][dir="rtl"][data-scroll-x]:not([data-scroll-y]) > .ui-sa__viewport,
[dir="rtl"] .ui-sa[data-fade][data-scroll-x]:not([data-scroll-y]) > .ui-sa__viewport {
  -webkit-mask-image: linear-gradient(to left, transparent, #000 var(--ui-sa-x-start), #000 calc(100% - var(--ui-sa-x-end)), transparent);
  mask-image: linear-gradient(to left, transparent, #000 var(--ui-sa-x-start), #000 calc(100% - var(--ui-sa-x-end)), transparent);
}
.ui-sa[data-fade] {
  transition: --ui-sa-y-start 160ms ease, --ui-sa-y-end 160ms ease, --ui-sa-x-start 160ms ease, --ui-sa-x-end 160ms ease;
}

/* The bar: a 10px strip over the content's edge, the thumb in it – hidden until there is something to scroll */
.ui-sa__bar {
  position: absolute;
  z-index: 1;
  display: none;
  opacity: 0;
  touch-action: none;
  user-select: none;
  transition: opacity 280ms var(--ui-sa-ease);
}
.ui-sa__bar[data-axis="y"] { top: var(--ui-sa-inset); bottom: var(--ui-sa-inset); inset-inline-end: 0; width: 10px; }
.ui-sa__bar[data-axis="x"] { left: var(--ui-sa-inset); right: var(--ui-sa-inset); bottom: 0; height: 10px; }
/* Both bars: each stops short of the corner the other one runs into */
.ui-sa[data-scroll-y][data-scroll-x] > .ui-sa__bar[data-axis="y"] { bottom: 10px; }
.ui-sa[data-scroll-y][data-scroll-x] > .ui-sa__bar[data-axis="x"] { inset-inline-end: 10px; }
.ui-sa[data-scroll-y] > .ui-sa__bar[data-axis="y"], .ui-sa[data-scroll-x] > .ui-sa__bar[data-axis="x"] { display: block; }

.ui-sa__thumb {
  position: absolute;
  border-radius: 999px;
  background: var(--ui-sa-thumb);
  cursor: default;
  transition: background-color 150ms ease, width 150ms var(--ui-sa-ease), height 150ms var(--ui-sa-ease);
  will-change: transform;
}
/* A wider, invisible grab area around the thin thumb */
.ui-sa__thumb::before { content: ""; position: absolute; inset: -4px; }
.ui-sa__bar[data-axis="y"] > .ui-sa__thumb { top: 0; inset-inline-end: var(--ui-sa-inset); width: var(--ui-sa-size); }
.ui-sa__bar[data-axis="x"] > .ui-sa__thumb { inset-inline-start: 0; bottom: var(--ui-sa-inset); height: var(--ui-sa-size); }
.ui-sa__bar[data-axis="y"]:hover > .ui-sa__thumb, .ui-sa[data-dragging] > .ui-sa__bar[data-axis="y"] > .ui-sa__thumb { width: var(--ui-sa-size-hover); }
.ui-sa__bar[data-axis="x"]:hover > .ui-sa__thumb, .ui-sa[data-dragging] > .ui-sa__bar[data-axis="x"] > .ui-sa__thumb { height: var(--ui-sa-size-hover); }
.ui-sa__bar:hover > .ui-sa__thumb { background: var(--ui-sa-thumb-hover); }
.ui-sa[data-dragging] .ui-sa__thumb { background: var(--ui-sa-thumb-active); }
.ui-sa[data-dragging] { user-select: none; }

/* When it shows: hover – while the pointer is over the box or it scrolls · scroll – only while it scrolls · always */
.ui-sa[data-type="always"] > .ui-sa__bar,
.ui-sa[data-scrolling] > .ui-sa__bar,
.ui-sa[data-dragging] > .ui-sa__bar { opacity: 1; transition-duration: 120ms; }
@media (hover: hover) {
  .ui-sa[data-type="hover"]:hover > .ui-sa__bar { opacity: 1; transition-duration: 120ms; }
}
/* Faded out it lets the pointer through to the content under it */
.ui-sa > .ui-sa__bar { pointer-events: none; }
.ui-sa:is([data-type="always"], [data-scrolling], [data-dragging]) > .ui-sa__bar { pointer-events: auto; }
@media (hover: hover) {
  .ui-sa[data-type="hover"]:hover > .ui-sa__bar { pointer-events: auto; }
}

/* Touch screens: the finger scrolls the content – the bar only shows where you are, a little thicker */
@media (pointer: coarse) {
  .ui-sa { --ui-sa-size: 4px; --ui-sa-size-hover: 4px; }
  .ui-sa > .ui-sa__bar { pointer-events: none; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-sa__bar, .ui-sa__thumb, .ui-sa[data-fade] { transition-duration: 1ms !important; }
}

/* Windows high contrast: the thumb keeps a system color */
@media (forced-colors: active) {
  .ui-sa__thumb { background: CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-sa {
  --ui-sa-thumb: rgba(255, 255, 255, 0.22);
  --ui-sa-thumb-hover: rgba(255, 255, 255, 0.36);
  --ui-sa-thumb-active: rgba(255, 255, 255, 0.5);
  --ui-sa-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`,m=[{title:`Pricing changes for usage-based plans in 2026`,site:`stripe.com`,read:`4 min`},{title:`How teams budget for LLM inference`,site:`a16z.com`,read:`9 min`},{title:`Token pricing across providers, compared`,site:`artificialanalysis.ai`,read:`6 min`},{title:`Seat-based vs. usage-based: what customers prefer`,site:`openviewpartners.com`,read:`7 min`},{title:`Q3 billing export`,site:`Internal · billing-q3.csv`,read:`2 min`},{title:`Churn after a price change – a case study`,site:`profitwell.com`,read:`5 min`},{title:`Credit packs and prepaid usage`,site:`orb.com`,read:`3 min`},{title:`Designing a pricing page for AI products`,site:`growth.design`,read:`8 min`},{title:`Customer interviews, September`,site:`Internal · notes.md`,read:`11 min`},{title:`The cost of a long context window`,site:`anthropic.com`,read:`6 min`},{title:`Overage fees and how users feel about them`,site:`nngroup.com`,read:`5 min`},{title:`Annual plan discounts that work`,site:`priceintelligently.com`,read:`4 min`}],h=[{name:`billing-q3.csv`,icon:i},{name:`pricing-draft.pdf`,icon:s},{name:`interviews.txt`,icon:c},{name:`plans-table.png`,icon:o},{name:`usage_model.py`,icon:r}];function g(){let e=(0,l.useId)();return(0,u.jsx)(`div`,{className:`sa-demo sa-demo--classic`,children:(0,u.jsxs)(`section`,{className:`sa-demo__card`,"aria-labelledby":e,children:[(0,u.jsxs)(`div`,{className:`sa-demo__head`,children:[(0,u.jsx)(`span`,{className:`sa-demo__title`,id:e,children:`Sources`}),(0,u.jsxs)(`span`,{className:`sa-demo__count`,children:[m.length,` read`]})]}),(0,u.jsx)(d,{className:`sa-demo__list`,maxHeight:240,fade:!0,"aria-label":`Sources`,children:(0,u.jsx)(`ol`,{className:`sa-demo__rows`,children:m.map(e=>(0,u.jsxs)(`li`,{className:`sa-demo__row`,children:[(0,u.jsx)(n,{icon:a,size:16,strokeWidth:1.5}),(0,u.jsxs)(`span`,{className:`sa-demo__text`,children:[(0,u.jsx)(`span`,{className:`sa-demo__name`,title:e.title,children:e.title}),(0,u.jsx)(`span`,{className:`sa-demo__meta`,children:e.site})]}),(0,u.jsx)(`span`,{className:`sa-demo__time`,children:e.read})]},e.title))})}),(0,u.jsx)(d,{className:`sa-demo__files`,orientation:`horizontal`,fade:!0,"aria-label":`Attached files`,children:(0,u.jsx)(`ul`,{className:`sa-demo__chips`,children:h.map(e=>(0,u.jsxs)(`li`,{className:`sa-demo__chip`,children:[(0,u.jsx)(n,{icon:e.icon,size:14,strokeWidth:1.5}),e.name]},e.name))})})]})})}export{g as default};
export { d as __InnerComponent };

import{t as e}from"./react-BkAXpnfr.js";import{t}from"./jsx-runtime-CTsRTJUX.js";import{t as n}from"./HugeiconsIcon-C2cDExRS.js";import{t as r}from"./Briefcase01Icon-CDbFzXE0.js";import{n as i,t as a}from"./demo-BmnaKgzv.js";import{t as o}from"./Calendar03Icon-DcAo2VXN.js";import{t as s}from"./InformationCircleIcon-BxAcce07.js";var c=e(),l=t();function u({open:e,onClose:t,children:n,side:r=`bottom`,align:i=`start`,offset:a=6,anchor:o,title:s,description:u,width:y,focusOnOpen:b=!0,unstyled:x,className:S,style:C,role:w=`dialog`,ref:T,...E}){let D=(0,c.useId)(),O=`${D}-title`,k=`${D}-desc`,A=(0,c.useRef)(null),j=(0,c.useRef)(t);j.current=t;let M=(0,c.useRef)(!e);e||(M.current=!0);let N=()=>o?.current??A.current?.parentElement??null,P=e=>!!e&&(!!A.current?.contains(e)||!!N()?.contains(e));if((0,c.useLayoutEffect)(()=>{let t=A.current;if(!e||!t)return;h(t);let n=()=>{let e=N();e&&_(t,e.getBoundingClientRect(),r,i,a)};n(),window.addEventListener(`resize`,n),window.addEventListener(`scroll`,n,!0);let o=typeof ResizeObserver>`u`?null:new ResizeObserver(n);return o?.observe(t),()=>{window.removeEventListener(`resize`,n),window.removeEventListener(`scroll`,n,!0),o?.disconnect(),g(t)}},[e,r,i,a]),(0,c.useEffect)(()=>{let t=A.current;if(!e||!t)return;b&&M.current&&!t.contains(document.activeElement)&&(f(t)??t).focus({preventScroll:!0});let n=p(N(),t),r=t.contains(document.activeElement),i=()=>r=!0,a=e=>r=!!e.relatedTarget&&t.contains(e.relatedTarget);return t.addEventListener(`focusin`,i),t.addEventListener(`focusout`,a),()=>{t.removeEventListener(`focusin`,i),t.removeEventListener(`focusout`,a),r&&m(n)}},[e]),(0,c.useEffect)(()=>{if(!e)return;let t=e=>{P(e.target)||j.current()},n=e=>{if(e.key!==`Escape`||e.defaultPrevented)return;let t=e.target?.closest?.(`[popover]`);if(t&&t!==A.current&&A.current?.contains(t))return;e.preventDefault(),e.stopPropagation();let n=P(document.activeElement),r=p(N(),A.current);j.current(),n&&r?.focus({preventScroll:!0})},r=e=>{let t=e.relatedTarget;P(e.target)&&t&&!P(t)&&j.current()};return document.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),document.addEventListener(`focusout`,r),()=>{document.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),document.removeEventListener(`focusout`,r)}},[e]),!e)return null;let F=d(s)||d(u);return(0,l.jsxs)(`div`,{...E,ref:e=>{A.current=e,typeof T==`function`?T(e):T&&(T.current=e)},className:[`ui-pop`,S].filter(Boolean).join(` `),"data-unstyled":x||void 0,role:w,"aria-labelledby":d(s)?O:E[`aria-labelledby`],"aria-describedby":d(u)?k:E[`aria-describedby`],tabIndex:-1,popover:`manual`,"data-side":r,"data-align":i,style:y==null?C:{...C,width:y,maxWidth:`calc(100vw - 16px)`},children:[(0,l.jsx)(`style`,{href:`ui-popover`,precedence:`default`,children:v}),F&&(0,l.jsxs)(`div`,{className:`ui-pop__head`,children:[d(s)&&(0,l.jsx)(`p`,{className:`ui-pop__title`,id:O,children:s}),d(u)&&(0,l.jsx)(`p`,{className:`ui-pop__desc`,id:k,children:u})]}),n]})}var d=e=>e!=null&&typeof e!=`boolean`&&e!==``,f=e=>[...e.querySelectorAll(`input, textarea, select, button, [href], [tabindex]`)].find(e=>e.tabIndex>=0&&!e.disabled&&e.getClientRects().length>0);function p(e,t){if(!e)return null;if(e.matches(`button, [href], input, [tabindex]`))return e;for(let n of e.querySelectorAll(`button, [href], input, [tabindex]`))if(!t?.contains(n))return n;return null}var m=e=>window.setTimeout(()=>{let t=document.activeElement;e?.isConnected&&(!t||t===document.body)&&e.focus({preventScroll:!0})});function h(e){`showPopover`in e&&!e.matches(`:popover-open`)&&e.showPopover()}function g(e){`hidePopover`in e&&e.isConnected&&e.matches(`:popover-open`)&&e.hidePopover()}function _(e,t,n,r,i){let a=document.documentElement.clientWidth||window.innerWidth,o=window.innerHeight;e.style.maxHeight=``;let s=e.offsetWidth,c=e.offsetHeight,l={bottom:o-t.bottom-i-8,top:t.top-i-8,right:a-t.right-i-8,left:t.left-i-8},u={top:`bottom`,bottom:`top`,left:`right`,right:`left`},d=n,f=r;l[d]<(d===`top`||d===`bottom`?c:s)&&l[u[d]]>l[d]&&(d=u[d]),(d===`left`||d===`right`)&&l[d]<s&&(d=l.bottom>=l.top?`bottom`:`top`);let p,m;if(d===`top`||d===`bottom`){let n=Math.min(c,Math.max(120,l[d]));p=d===`bottom`?t.bottom+i:t.top-i-n,m=f===`start`?t.left:f===`end`?t.right-s:t.left+t.width/2-s/2,f===`start`&&m+s>a-8&&t.right-s>=8?(f=`end`,m=t.right-s):f===`end`&&m<8&&t.left+s<=a-8&&(f=`start`,m=t.left),m=Math.min(Math.max(8,m),a-8-s),c>n&&(e.style.maxHeight=`${n}px`)}else m=d===`right`?t.right+i:t.left-i-s,p=f===`start`?t.top:f===`end`?t.bottom-c:t.top+t.height/2-c/2,f===`start`&&p+c>o-8&&t.bottom-c>=8?(f=`end`,p=t.bottom-c):f===`end`&&p<8&&t.top+c<=o-8&&(f=`start`,p=t.top),p=Math.min(Math.max(8,p),Math.max(8,o-8-c)),c>o-16&&(e.style.maxHeight=`${o-16}px`);e.style.top=`${Math.round(p)}px`,e.style.left=`${Math.round(m)}px`,e.dataset.side=d,e.dataset.align=f}var v=`
/* Colors and motion as variables – override them on .ui-pop (see Theming in the docs) */
.ui-pop {
  --ui-pop-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-pop-strong: var(--aui-ink, #171717);
  --ui-pop-ink: var(--aui-ink, #171717);
  --ui-pop-muted: var(--aui-muted, #8f8f8f);
  --ui-pop-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(0, 0, 0, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.18), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-pop-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A white card in the top layer: a 1px edge and a deeper drop */
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: block;
  box-sizing: border-box;
  max-height: calc(100vh - 16px);
  margin: 0;
  border: 0;
  transform-origin: top left;
  animation: ui-pop-in 220ms var(--ui-pop-ease) both;
  max-width: calc(100vw - 16px);
}
/* Unstyled: the browser's popover look switched off at no weight, so any class of yours wins */
:where(.ui-pop) { padding: 0; background: none; color: inherit; overflow: visible; }
/* The card itself – left out with unstyled, so your own classes draw it */
.ui-pop:not([data-unstyled]) {
  /* Fits its content up to 360px – a long URL or name wraps instead of stretching it; the width prop lifts the cap */
  max-width: min(360px, calc(100vw - 16px));
  padding: 16px;
  border-radius: calc(var(--aui-radius-lg, 10px) + 6px);
  background: var(--ui-pop-surface);
  box-shadow: var(--ui-pop-shadow);
  color: var(--ui-pop-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  overflow: auto;
  overscroll-behavior: contain;
  -webkit-font-smoothing: antialiased;
}
.ui-pop::backdrop { display: none; }
.ui-pop:focus { outline: none; }
.ui-pop *, .ui-pop *::before, .ui-pop *::after { box-sizing: border-box; }

/* It grows out of the side and edge it is attached to */
.ui-pop[data-align="end"] { transform-origin: top right; }
.ui-pop[data-align="center"] { transform-origin: top center; }
.ui-pop[data-side="top"] { transform-origin: bottom left; animation-name: ui-pop-in-up; }
.ui-pop[data-side="top"][data-align="end"] { transform-origin: bottom right; }
.ui-pop[data-side="top"][data-align="center"] { transform-origin: bottom center; }
.ui-pop[data-side="right"] { transform-origin: top left; animation-name: ui-pop-in-right; }
.ui-pop[data-side="right"][data-align="end"] { transform-origin: bottom left; }
.ui-pop[data-side="right"][data-align="center"] { transform-origin: center left; }
.ui-pop[data-side="left"] { transform-origin: top right; animation-name: ui-pop-in-left; }
.ui-pop[data-side="left"][data-align="end"] { transform-origin: bottom right; }
.ui-pop[data-side="left"][data-align="center"] { transform-origin: center right; }

.ui-pop__head { display: grid; gap: 2px; min-width: 0; }
.ui-pop__head:not(:last-child) { margin-bottom: 14px; }
.ui-pop__title { margin: 0; font-weight: 500; color: var(--ui-pop-strong); overflow-wrap: anywhere; }
.ui-pop__desc { margin: 0; font-size: 12.5px; line-height: 17px; color: var(--ui-pop-muted); overflow-wrap: anywhere; }

@keyframes ui-pop-in { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-pop-in-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }
@keyframes ui-pop-in-right { from { opacity: 0; transform: scale(0.96) translateX(-4px); } }
@keyframes ui-pop-in-left { from { opacity: 0; transform: scale(0.96) translateX(4px); } }

/* Touch screens: 15px text, so it reads like the rest of a phone UI */
@media (pointer: coarse) {
  .ui-pop { padding: 16px; font-size: 15px; line-height: 22px; }
  .ui-pop__desc { font-size: 13px; line-height: 18px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-pop { animation-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-pop {
  --ui-pop-surface: var(--aui-overlay, var(--aui-surface, #19191b));
  --ui-pop-strong: var(--aui-ink, #ededed);
  --ui-pop-ink: var(--aui-ink, #ededed);
  --ui-pop-muted: var(--aui-muted, #8b8b92);
  --ui-pop-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(255, 255, 255, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.6));
  color-scheme: dark;
}
`,y=[{id:`daily`,label:`Every day`,hint:`At 9:00`,icon:a},{id:`weekdays`,label:`Weekdays`,hint:`Monday to Friday, 9:00`,icon:r},{id:`weekly`,label:`Every Monday`,hint:`Covers the week before`,icon:i}];function b(){let e=(0,c.useRef)(null),[t,r]=(0,c.useState)(`weekly`),[i,a]=(0,c.useState)(`weekly`),[d,f]=(0,c.useState)(!0),[p,m]=(0,c.useState)(!1);(0,c.useLayoutEffect)(()=>{e.current?.closest(`.card__preview`)&&f(!1)},[]);let h=y.find(e=>e.id===t)??y[0],g=()=>{f(!1),a(t)};return(0,l.jsx)(`div`,{ref:e,className:`pop-demo pop-demo--classic`,children:(0,l.jsxs)(`section`,{className:`pop-demo__card`,"aria-label":`Weekly digest`,children:[(0,l.jsxs)(`div`,{className:`pop-demo__row`,children:[(0,l.jsxs)(`span`,{className:`pop-demo__text`,children:[(0,l.jsx)(`span`,{className:`pop-demo__name`,children:`Weekly digest`}),(0,l.jsx)(`span`,{className:`pop-demo__meta`,children:`Sums up merged pull requests and posts them to #eng-updates`})]}),(0,l.jsxs)(`span`,{className:`pop-demo__anchor`,children:[(0,l.jsxs)(`button`,{type:`button`,className:`pop-demo__button`,"aria-haspopup":`dialog`,"aria-expanded":d,onClick:()=>d?g():f(!0),children:[(0,l.jsx)(n,{icon:o,size:16,strokeWidth:1.5}),h.label]}),(0,l.jsx)(u,{open:d,onClose:g,align:`end`,width:280,title:`Schedule`,description:`The digest runs on its own and posts when it's done.`,children:(0,l.jsxs)(`form`,{className:`pop-demo__form`,onSubmit:e=>{e.preventDefault(),r(i),f(!1)},children:[(0,l.jsx)(`div`,{className:`pop-demo__options`,role:`radiogroup`,"aria-label":`How often`,children:y.map(e=>(0,l.jsxs)(`label`,{className:`pop-demo__option`,children:[(0,l.jsx)(`input`,{type:`radio`,name:`pop-demo-plan`,value:e.id,checked:i===e.id,onChange:()=>a(e.id)}),(0,l.jsx)(n,{icon:e.icon,size:16,strokeWidth:1.5}),(0,l.jsxs)(`span`,{className:`pop-demo__text`,children:[(0,l.jsx)(`span`,{children:e.label}),(0,l.jsx)(`span`,{className:`pop-demo__meta`,children:e.hint})]})]},e.id))}),(0,l.jsxs)(`div`,{className:`pop-demo__actions`,children:[(0,l.jsx)(`button`,{type:`button`,className:`pop-demo__button`,onClick:g,children:`Cancel`}),(0,l.jsx)(`button`,{type:`submit`,className:`pop-demo__button pop-demo__button--primary`,children:`Save`})]})]})})]})]}),(0,l.jsxs)(`div`,{className:`pop-demo__foot`,children:[(0,l.jsx)(`span`,{children:`About 40 credits a run`}),(0,l.jsxs)(`span`,{className:`pop-demo__anchor`,children:[(0,l.jsx)(`button`,{type:`button`,className:`pop-demo__info`,"aria-label":`How credits are counted`,"aria-haspopup":`dialog`,"aria-expanded":p,onClick:()=>m(e=>!e),children:(0,l.jsx)(n,{icon:s,size:14,strokeWidth:1.6})}),(0,l.jsx)(u,{open:p,onClose:()=>m(!1),side:`top`,align:`center`,width:240,"aria-label":`How credits are counted`,className:`pop-demo__tip`,children:`A run costs what its model reads and writes. Longer weeks with more pull requests cost a little more.`})]})]})]})})}export{b as default};
export { u as __InnerComponent };

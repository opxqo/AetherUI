import{t as e}from"./react-BkAXpnfr.js";import{t}from"./jsx-runtime-CTsRTJUX.js";import{t as n}from"./HugeiconsIcon-C2cDExRS.js";import{n as r,r as i,t as a}from"./SortingAZ01Icon-BDynvc_p.js";import{t as o}from"./ArrowDown01Icon-DDfnNeUj.js";import{t as s}from"./Clock01Icon-Caopc-kj.js";import{t as c}from"./Coins01Icon-BF-NvAYp.js";import{t as l}from"./Copy01Icon-DrPxamgF.js";import{t as u}from"./Delete02Icon-CsyBlwAn.js";import{t as d}from"./Folder01Icon-CEhnVDRo.js";import{t as f}from"./MoreHorizontalIcon-CBUy2huH.js";import{t as p}from"./Notification03Icon-BmchaGD7.js";import{t as m}from"./RepeatIcon-CJJ1C8N9.js";import{t as h}from"./Target02Icon-B_T0iwXf.js";import{t as g}from"./TestTube01Icon-D7ARShpk.js";import{t as _}from"./demo-3fgOHrxN.js";var v=e(),y=t();function b({trigger:e,items:t,align:n=`start`,side:r=`bottom`,title:i,header:a,open:o,defaultOpen:s=!1,onOpenChange:c,menuClassName:l,width:u,empty:d=`Nothing here yet`,className:f,"aria-label":p}){let m=(0,v.useId)(),h=`${m}-trigger`,g=`${m}-menu`,_=`${m}-title`,[b,S]=(0,v.useState)(s),A=o??b,j=(0,v.useRef)(null),M=(0,v.useRef)(null),N=(0,v.useRef)(`first`),F=(0,v.useRef)(!A);A||(F.current=!0);let I=(0,v.useRef)(h),L=Array.isArray(t)?t.filter(Boolean):[],R=e=>{e!==A&&(o===void 0&&S(e),c?.(e))},z=()=>T(j.current,M.current),B=e=>{e===`now`&&z()?.focus({preventScroll:!0}),R(!1),e===!0&&E(z())},V=e=>{N.current=e?.detail?`menu`:`first`,R(!A)};(0,v.useEffect)(()=>{let e=z();e&&(e.id||=h,e.hasAttribute(`aria-haspopup`)||e.setAttribute(`aria-haspopup`,`menu`),I.current=e.id)},[]),(0,v.useLayoutEffect)(()=>{let e=M.current;if(!A||!e)return;D(e);let t=()=>j.current&&k(e,j.current.getBoundingClientRect(),r,n,6);t(),window.addEventListener(`resize`,t),window.addEventListener(`scroll`,t,!0);let i=typeof ResizeObserver>`u`?null:new ResizeObserver(t);return i?.observe(e),()=>{window.removeEventListener(`resize`,t),window.removeEventListener(`scroll`,t,!0),i?.disconnect(),O(e)}},[A,r,n]),(0,v.useEffect)(()=>{if(!A)return;let e=M.current?.querySelector(`:scope > .ui-dm__list`),t=N.current;if(!e||!F.current)return;if(t===`menu`)return e.focus({preventScroll:!0});let n=C(e),r=n.find(e=>e.getAttribute(`aria-checked`)===`true`);w((t===`last`?n[n.length-1]:r??n[0])??e)},[A]),(0,v.useEffect)(()=>{if(!A)return;let e=e=>{j.current?.contains(e.target)||B(!1)};return document.addEventListener(`pointerdown`,e,!0),()=>document.removeEventListener(`pointerdown`,e,!0)});let H=e=>{A||e.key!==`ArrowDown`&&e.key!==`ArrowUp`||M.current?.contains(e.target)||(e.preventDefault(),N.current=e.key===`ArrowUp`?`last`:`first`,R(!0))},U=e=>{let t=e.relatedTarget;A&&t&&!j.current?.contains(t)&&B(!1)},W={id:h,"aria-haspopup":`menu`,"aria-expanded":A,"aria-controls":A?g:void 0,onClick:V};return(0,y.jsxs)(`span`,{ref:j,className:[`ui-dm`,f].filter(Boolean).join(` `),onKeyDown:H,onBlur:U,children:[(0,y.jsx)(`style`,{href:`ui-dropdown-menu`,precedence:`default`,children:P}),e({open:A,toggle:V,triggerProps:W}),A&&(0,y.jsxs)(`div`,{ref:M,className:[`ui-dm__panel`,l].filter(Boolean).join(` `),popover:`manual`,"data-side":r,"data-align":n,style:u==null?void 0:{width:u,maxWidth:`calc(100vw - 16px)`},children:[a,i&&(0,y.jsx)(`span`,{className:`ui-dm__title`,id:_,children:i}),(0,y.jsx)(x,{id:g,items:L,empty:d,labelledBy:i?_:p?void 0:I.current,label:i?void 0:p,onPick:()=>B(!0),onClose:B})]})]})}function x({id:e,items:t,empty:n,labelledBy:r,label:i,onPick:a,onClose:o,onBack:s}){let c=(0,v.useId)(),l=(0,v.useRef)(null),[u,d]=(0,v.useState)(null),[f,p]=(0,v.useState)(null),m=(0,v.useRef)(0),h=(0,v.useRef)(null),g=(0,v.useRef)({text:``,at:0});(0,v.useEffect)(()=>()=>window.clearTimeout(m.current),[]);let _=()=>{window.clearTimeout(m.current),h.current=null},b=(e,t,n)=>{window.clearTimeout(m.current),h.current=n,m.current=window.setTimeout(()=>{h.current=null,e()},t)},x=e=>l.current?.querySelector(`:scope > [data-index="${e}"]`)??null,T=(e,t)=>{_(),p(n=>n?.index===e?t?{index:e,focus:t}:n:{index:e,focus:t}),t&&f?.index===e&&w(C(document.getElementById(`${c}-sub`)?.querySelector(`.ui-dm__list`)??null)[0])},E=()=>{let e=f?.index;p(null),e!=null&&w(x(e))},D=(e,n)=>{let r=t[e];if(r&&!r.disabled){if(r.submenu){!n&&f?.index===e&&!f.focus?p(null):T(e,n);return}r.onSelect?.(),r.keepOpen||a()}},O=e=>{let n=Date.now();g.current.text=n-g.current.at>700?e:g.current.text+e,g.current.at=n;let r=g.current.text.toLowerCase(),i=C(l.current),a=i.indexOf(document.activeElement),o=r.length===1?a+1:Math.max(a,0);for(let e=0;e<i.length;e++){let n=i[(o+e)%i.length];if((t[Number(n.dataset.index)]?.label??``).toLowerCase().startsWith(r))return w(n)}},k=e=>{let n=C(l.current),r=n.indexOf(document.activeElement),i=r>=0?Number(n[r].dataset.index):-1,a=i>=0?t[i]:void 0,c=()=>{e.preventDefault(),e.stopPropagation()},u=e=>{c(),f&&p(null),n.length&&w(n[(e+n.length)%n.length])};switch(e.key){case`ArrowDown`:return u(r+1);case`ArrowUp`:return u(r<0?-1:r-1);case`Home`:case`PageUp`:return u(0);case`End`:case`PageDown`:return u(-1);case`ArrowRight`:a?.submenu&&(c(),T(i,!0));return;case`ArrowLeft`:s&&(c(),s());return;case`Escape`:return c(),s?s():o(`now`);case`Enter`:case` `:return c(),e.key===` `&&Date.now()-g.current.at<700?O(` `):D(i,!0);case`Tab`:return o(`now`);default:e.key.length===1&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&(c(),O(e.key))}},A=e=>{let t=e.target;if(t===l.current||t.parentElement!==l.current)return d(null);d({top:t.offsetTop,height:t.offsetHeight,danger:t.hasAttribute(`data-danger`)})},P=e=>{let t=e.relatedTarget;(!t||t.parentElement!==l.current)&&d(null)},F=f?t[f.index]?.submenu:void 0;return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsxs)(`div`,{ref:l,id:e,className:`ui-dm__list`,role:`menu`,"aria-orientation":`vertical`,"aria-labelledby":r,"aria-label":i,tabIndex:-1,onKeyDown:k,onFocus:A,onBlur:P,onPointerLeave:()=>{_(),l.current?.contains(document.activeElement)&&document.activeElement!==l.current&&l.current?.focus({preventScroll:!0})},children:[u&&(0,y.jsx)(`span`,{className:`ui-dm__glow`,"aria-hidden":`true`,"data-danger":u.danger||void 0,style:{transform:`translateY(${u.top}px)`,height:u.height}}),t.length===0&&(0,y.jsx)(`span`,{className:`ui-dm__empty`,children:n}),t.map((e,t)=>{let n=e.checked!==void 0&&!e.submenu,r=n?e.type===`checkbox`?`menuitemcheckbox`:`menuitemradio`:`menuitem`,i=f?.index===t;return(0,y.jsxs)(v.Fragment,{children:[e.divider&&t>0&&(0,y.jsx)(`span`,{className:`ui-dm__sep`,role:`separator`}),(0,y.jsxs)(`div`,{className:`ui-dm__item`,role:r,tabIndex:-1,"data-index":t,"aria-checked":n?!!e.checked:void 0,"aria-disabled":e.disabled||void 0,"aria-haspopup":e.submenu?`menu`:void 0,"aria-expanded":e.submenu?i:void 0,"aria-controls":e.submenu&&i?`${c}-sub-list`:void 0,"data-danger":e.danger||void 0,"data-rich":e.description?``:void 0,"data-open":i||void 0,onPointerDown:e=>e.preventDefault(),onPointerMove:n=>{let r=n.currentTarget;if(e.disabled){document.activeElement!==l.current&&l.current?.focus({preventScroll:!0});return}document.activeElement!==r&&r.focus({preventScroll:!0}),e.submenu?i?_():h.current!==t&&b(()=>T(t,!1),90,t):f?h.current!==-1&&b(()=>p(null),220,-1):_()},onClick:e=>D(t,e.detail===0),children:[(e.logo||e.icon)&&(0,y.jsx)(`span`,{className:`ui-dm__icon`,"data-logo":e.logo?``:void 0,"aria-hidden":`true`,children:e.logo??(0,y.jsx)(j,{icon:e.icon})}),(0,y.jsxs)(`span`,{className:`ui-dm__label`,children:[(0,y.jsx)(`span`,{className:`ui-dm__text`,title:e.label,children:e.label}),e.description&&(0,y.jsx)(`span`,{className:`ui-dm__desc`,title:e.description,children:e.description})]}),e.shortcut&&(0,y.jsx)(`kbd`,{className:`ui-dm__kbd`,children:e.shortcut}),e.submenu&&(0,y.jsx)(`span`,{className:`ui-dm__more`,"aria-hidden":`true`,children:(0,y.jsx)(M,{})}),n&&(0,y.jsx)(`span`,{className:`ui-dm__check`,"aria-hidden":`true`,children:e.checked&&(0,y.jsx)(N,{})})]})]},`${t}-${e.label}`)})]}),f&&F&&(0,y.jsx)(S,{id:`${c}-sub`,listId:`${c}-sub-list`,row:()=>x(f.index),items:F,focus:f.focus,label:t[f.index]?.label,onEnter:()=>_(),onBack:E,onPick:a,onClose:o})]})}function S({id:e,listId:t,row:n,items:r,focus:i,label:a,onEnter:o,onBack:s,onPick:c,onClose:l}){let u=(0,v.useRef)(null);return(0,v.useLayoutEffect)(()=>{let e=u.current;if(!e)return;D(e);let t=()=>{let t=n()?.getBoundingClientRect();t&&k(e,new DOMRect(t.left-4,t.top-4,t.width+8,t.height+8),`right`,`start`,4)};return t(),window.addEventListener(`resize`,t),window.addEventListener(`scroll`,t,!0),()=>{window.removeEventListener(`resize`,t),window.removeEventListener(`scroll`,t,!0),O(e)}},[]),(0,v.useEffect)(()=>{i&&w(C(u.current?.querySelector(`.ui-dm__list`)??null)[0])},[i]),(0,y.jsx)(`div`,{ref:u,id:e,className:`ui-dm__panel`,"data-sub":``,popover:`manual`,onPointerEnter:o,children:(0,y.jsx)(x,{id:t,items:r,label:a,onPick:c,onClose:l,onBack:s})})}var C=e=>e?[...e.querySelectorAll(`:scope > [role^="menuitem"]:not([aria-disabled="true"])`)]:[];function w(e){e&&(e.focus({preventScroll:!0}),e.scrollIntoView?.({block:`nearest`}))}function T(e,t){if(!e)return null;let n=e.querySelectorAll(`button, [href], input, [tabindex]`);for(let e of n)if(!t?.contains(e))return e;return null}var E=e=>window.setTimeout(()=>{let t=document.activeElement;e?.isConnected&&(!t||t===document.body)&&e.focus({preventScroll:!0})});function D(e){`showPopover`in e&&!e.matches(`:popover-open`)&&e.showPopover()}function O(e){`hidePopover`in e&&e.isConnected&&e.matches(`:popover-open`)&&e.hidePopover()}function k(e,t,n,r,i){e.style.setProperty(`--ui-dm-trigger-w`,`${Math.round(t.width)}px`);let a=document.documentElement.clientWidth||window.innerWidth,o=window.innerHeight;e.style.maxHeight=``;let s=e.offsetWidth,c=e.offsetHeight,l={bottom:o-t.bottom-i-8,top:t.top-i-8,right:a-t.right-i-8,left:t.left-i-8},u={top:`bottom`,bottom:`top`,left:`right`,right:`left`},d=n,f=r,p,m,h=d===`top`||d===`bottom`;if(l[d]<(h?c:s)&&l[u[d]]>l[d]&&(d=u[d]),!h&&l[d]<s)d=`bottom`,p=t.bottom-2,m=Math.min(Math.max(8,t.left+16),a-8-s),e.style.maxHeight=`${Math.max(120,o-p-8)}px`;else if(d===`top`||d===`bottom`){let n=Math.min(c,Math.max(120,l[d]));p=d===`bottom`?t.bottom+i:t.top-i-n,m=f===`start`?t.left:t.right-s,f===`start`&&m+s>a-8&&t.right-s>=8?(f=`end`,m=t.right-s):f===`end`&&m<8&&t.left+s<=a-8&&(f=`start`,m=t.left),m=Math.min(Math.max(8,m),a-8-s),c>n&&(e.style.maxHeight=`${n}px`)}else m=d===`right`?t.right+i:t.left-i-s,p=f===`start`?t.top:t.bottom-c,p+c>o-8&&(p=Math.max(8,o-8-c)),p<8&&(p=8),c>o-16&&(e.style.maxHeight=`${o-16}px`);e.style.top=`${Math.round(p)}px`,e.style.left=`${Math.round(m)}px`,e.dataset.side=d,e.dataset.align=f}var A=e=>Array.isArray(e)&&e.length>0&&e.every(e=>Array.isArray(e)&&typeof e[0]==`string`);function j({icon:e}){return A(e)?(0,y.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,focusable:`false`,children:e.map(([e,{key:t,...n}],r)=>(0,v.createElement)(e,{...n,key:String(t??r)}))}):(0,y.jsx)(y.Fragment,{children:e})}function M(){return(0,y.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,y.jsx)(`path`,{d:`M9 6s6 4.42 6 6-6 6-6 6`})})}function N(){return(0,y.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,y.jsx)(`path`,{className:`ui-dm__tick`,d:`M5 14 8.5 17.5 19 6.5`,pathLength:1})})}var P=`
/* Colors and motion as variables – override them on .ui-dm (see Theming in the docs) */
.ui-dm {
  --ui-dm-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-dm-ink: var(--aui-ink, #171717);
  --ui-dm-text: var(--aui-ink, #262626);
  --ui-dm-icon: var(--aui-muted, #8f8f8f);
  --ui-dm-faint: var(--aui-placeholder, #a3a3a3);
  --ui-dm-line: var(--aui-border, #ececec);
  --ui-dm-glow: #f4f4f5;
  --ui-dm-danger: var(--aui-danger, #d92d20);
  --ui-dm-danger-glow: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  --ui-dm-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(0, 0, 0, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.18), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-dm-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-dm-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-dm-radius: calc(var(--aui-radius-lg, 10px) + 4px);
  --ui-dm-row-radius: calc(var(--aui-radius-sm, 5px) + 4px);

  position: relative;
  display: inline-flex;
  min-width: 0;
}

/* The menu: a white card in the top layer, a 1px edge and a deeper drop */
.ui-dm__panel {
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 180px;
  /* Fits its content up to 320px – long items shorten with … (full text on hover) instead of stretching it; the width prop lifts the cap */
  max-width: min(320px, calc(100vw - 16px));
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 5px;
  border: 0;
  border-radius: var(--ui-dm-radius);
  background: var(--ui-dm-surface);
  box-shadow: var(--ui-dm-shadow);
  color: var(--ui-dm-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  overflow: visible;
  -webkit-font-smoothing: antialiased;
  transform-origin: top left;
  animation: ui-dm-in 220ms var(--ui-dm-ease) both;
}
.ui-dm__panel::backdrop { display: none; }
.ui-dm__panel[data-align="end"] { transform-origin: top right; }
.ui-dm__panel[data-side="top"] { transform-origin: bottom left; animation-name: ui-dm-in-up; }
.ui-dm__panel[data-side="top"][data-align="end"] { transform-origin: bottom right; }
.ui-dm__panel[data-side="right"] { transform-origin: top left; animation-name: ui-dm-in-side; animation-duration: 160ms; }
.ui-dm__panel[data-side="left"] { transform-origin: top right; animation-name: ui-dm-in-side; animation-duration: 160ms; }

.ui-dm__title { display: block; flex: none; padding: 7px 10px 5px; font-size: 12px; line-height: 16px; font-weight: 500; color: var(--ui-dm-icon); }

/* The rows; a long menu scrolls inside the card */
.ui-dm__list {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: 1px;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
}
.ui-dm__list:focus { outline: none; }

/* One soft highlight that glides between the rows */
.ui-dm__glow {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  border-radius: var(--ui-dm-row-radius);
  background: var(--ui-dm-glow);
  pointer-events: none;
  transition: transform 180ms var(--ui-dm-ease), height 180ms var(--ui-dm-ease), background-color 120ms ease;
}
.ui-dm__glow[data-danger] { background: var(--ui-dm-danger-glow); }

.ui-dm__item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 9px;
  box-sizing: border-box;
  min-width: 0;
  min-height: 34px;
  padding: 0 10px;
  border-radius: var(--ui-dm-row-radius);
  color: var(--ui-dm-text);
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: color 120ms ease;
}
.ui-dm__item[data-rich] { min-height: 46px; padding: 7px 10px; }
.ui-dm__item:focus { outline: none; color: var(--ui-dm-ink); }
.ui-dm__item:focus-visible { outline: 2px solid var(--ui-dm-focus); outline-offset: -2px; }
/* The item whose submenu is open keeps a highlight while the focus is in the submenu */
.ui-dm__item[data-open] { color: var(--ui-dm-ink); }
.ui-dm__item[data-open]:not(:focus) { background: var(--ui-dm-glow); }
.ui-dm__item[aria-checked="true"] { color: var(--ui-dm-ink); font-weight: 500; }
.ui-dm__item[data-danger], .ui-dm__item[data-danger]:focus { color: var(--ui-dm-danger); }
.ui-dm__item[aria-disabled="true"] { color: var(--ui-dm-faint); cursor: default; }

.ui-dm__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-dm-icon); transition: color 120ms ease; }
.ui-dm__icon > svg { display: block; width: 16px; height: 16px; }
.ui-dm__icon[data-logo] > svg, .ui-dm__icon[data-logo] > img { width: 14px; height: 14px; }
.ui-dm__item:focus .ui-dm__icon:not([data-logo]), .ui-dm__item[data-open] .ui-dm__icon:not([data-logo]) { color: var(--ui-dm-ink); }
.ui-dm__item[data-danger] .ui-dm__icon { color: var(--ui-dm-danger); }
.ui-dm__item[aria-disabled="true"] .ui-dm__icon { opacity: 0.5; color: var(--ui-dm-icon); }

/* Long names stay on one line – the full name on hover */
.ui-dm__label { display: grid; flex: 1; gap: 1px; min-width: 0; }
.ui-dm__text, .ui-dm__desc { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-dm__desc { font-size: 12.5px; line-height: 17px; font-weight: 400; color: var(--ui-dm-icon); }

.ui-dm__kbd { flex: none; padding-left: 16px; font: inherit; font-size: 12px; font-weight: 400; letter-spacing: 0.04em; color: var(--ui-dm-faint); }
.ui-dm__more, .ui-dm__check { display: grid; flex: none; place-items: center; width: 14px; height: 14px; }
.ui-dm__more { color: var(--ui-dm-faint); }
.ui-dm__check { color: var(--ui-dm-ink); }
.ui-dm__more > svg, .ui-dm__check > svg { display: block; width: 14px; height: 14px; }
.ui-dm__tick { stroke-dasharray: 1; animation: ui-dm-draw 280ms 40ms var(--ui-dm-ease) both; }

.ui-dm__sep { display: block; height: 1px; margin: 5px 4px; background: var(--ui-dm-line); }
.ui-dm__empty { display: block; padding: 6px 8px; color: var(--ui-dm-faint); }

@keyframes ui-dm-in { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-dm-in-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }
@keyframes ui-dm-in-side { from { opacity: 0; transform: scale(0.98); } }
@keyframes ui-dm-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }

/* Touch screens: rows a finger can hit */
@media (pointer: coarse) {
  .ui-dm__item { min-height: 40px; }
  .ui-dm__item[data-rich] { min-height: 48px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-dm__panel, .ui-dm__tick { animation-duration: 1ms; }
  .ui-dm__glow, .ui-dm__item, .ui-dm__icon { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-dm {
  --ui-dm-surface: var(--aui-overlay, var(--aui-surface, #19191b));
  --ui-dm-ink: var(--aui-ink, #ededed);
  --ui-dm-text: var(--aui-ink, #e4e4e7);
  --ui-dm-icon: var(--aui-muted, #8b8b92);
  --ui-dm-faint: var(--aui-placeholder, #5c5c63);
  --ui-dm-line: var(--aui-border, #2a2a2e);
  --ui-dm-glow: #26262a;
  --ui-dm-danger: var(--aui-danger, #ff8a7a);
  --ui-dm-danger-glow: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-dm-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(255, 255, 255, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.6));
  --ui-dm-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`,F=[{id:`evals`,name:`Nightly evals`,started:`Today 14:02`,at:3,secs:392,cost:1.84,folder:`Evals`},{id:`docs`,name:`Docs sync`,started:`Today 13:50`,at:2,secs:125,cost:.31,folder:`Agents`},{id:`notes`,name:`Release notes`,started:`Today 11:12`,at:1,secs:708,cost:3.2,folder:`Agents`}],I=[{id:`newest`,label:`Newest`,icon:s,by:(e,t)=>t.at-e.at},{id:`longest`,label:`Longest`,icon:_,by:(e,t)=>t.secs-e.secs},{id:`cost`,label:`Most expensive`,icon:c,by:(e,t)=>t.cost-e.cost},{id:`name`,label:`Name`,icon:a,by:(e,t)=>e.name.localeCompare(t.name)}],L=[{name:`Evals`,icon:h},{name:`Agents`,icon:d},{name:`Experiments`,icon:g},{name:`Archive`,icon:i}],R=e=>`${Math.floor(e/60)}m ${String(e%60).padStart(2,`0`)}s`;function z(){let e=(0,v.useRef)(null),[t,i]=(0,v.useState)(`newest`),[a,s]=(0,v.useState)(()=>Object.fromEntries(F.map(e=>[e.id,e.folder]))),[c,h]=(0,v.useState)({evals:!0}),[g,_]=(0,v.useState)(`Open a run's menu – ⋯ or ↓ on it`),[x,S]=(0,v.useState)(`evals`);(0,v.useLayoutEffect)(()=>{e.current?.closest(`.card__preview`)&&S(null)},[]);let C=I.find(e=>e.id===t)??I[0],w=[...F].sort(C.by),T=e=>[{label:`Rerun`,icon:m,shortcut:`⌘R`,onSelect:()=>_(`Rerun queued for ${e.name}`)},{label:`Duplicate`,icon:l,shortcut:`⌘D`,onSelect:()=>_(`${e.name} duplicated`)},{label:`Copy link`,icon:r,shortcut:`⌘L`,onSelect:()=>_(`Link copied`)},{label:`Move to`,icon:d,divider:!0,submenu:L.map(t=>({label:t.name,icon:t.icon,checked:a[e.id]===t.name,onSelect:()=>{s(n=>({...n,[e.id]:t.name})),_(`${e.name} moved to ${t.name}`)}}))},{label:`Notify when done`,icon:p,type:`checkbox`,checked:!!c[e.id],keepOpen:!0,onSelect:()=>h(t=>({...t,[e.id]:!t[e.id]}))},{label:`Delete run`,icon:u,danger:!0,divider:!0,onSelect:()=>_(`${e.name} would be deleted – kept for the demo`)}];return(0,y.jsx)(`div`,{ref:e,className:`dm-demo dm-demo--classic`,children:(0,y.jsxs)(`section`,{className:`dm-demo__card`,"aria-label":`Runs`,children:[(0,y.jsxs)(`header`,{className:`dm-demo__head`,children:[(0,y.jsx)(`h3`,{className:`dm-demo__title`,children:`Runs`}),(0,y.jsx)(b,{align:`end`,title:`Sort by`,items:I.map(e=>({label:e.label,icon:e.icon,checked:e.id===t,onSelect:()=>i(e.id)})),trigger:({triggerProps:e})=>(0,y.jsxs)(`button`,{type:`button`,className:`dm-demo__sort`,...e,children:[(0,y.jsx)(`span`,{className:`dm-demo__muted`,children:`Sort:`}),` `,C.label,(0,y.jsx)(n,{icon:o,size:13,strokeWidth:1.8})]})})]}),(0,y.jsx)(`ul`,{className:`dm-demo__rows`,children:w.map(e=>(0,y.jsxs)(`li`,{className:`dm-demo__row`,children:[(0,y.jsx)(`span`,{className:`dm-demo__glyph`,"aria-hidden":`true`,children:(0,y.jsx)(n,{icon:L.find(t=>t.name===a[e.id])?.icon??d,size:15,strokeWidth:1.5})}),(0,y.jsxs)(`span`,{className:`dm-demo__text`,children:[(0,y.jsx)(`span`,{className:`dm-demo__name`,children:e.name}),(0,y.jsxs)(`span`,{className:`dm-demo__meta`,children:[e.started,` · `,R(e.secs),` · $`,e.cost.toFixed(2)]})]}),(0,y.jsx)(b,{align:`end`,items:T(e),open:x===e.id,onOpenChange:t=>S(t?e.id:null),trigger:({triggerProps:t})=>(0,y.jsx)(`button`,{type:`button`,className:`dm-demo__more`,"aria-label":`Actions for ${e.name}`,...t,children:(0,y.jsx)(n,{icon:f,size:16,strokeWidth:1.8})})})]},e.id))}),(0,y.jsx)(`p`,{className:`dm-demo__note`,"aria-live":`polite`,children:g})]})})}export{z as default};
export { b as __InnerComponent };

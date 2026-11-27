import{t as e}from"./react-BkAXpnfr.js";import{t}from"./jsx-runtime-CTsRTJUX.js";/* empty css             */var n=e(),r=t(),i=e=>e instanceof Date&&!Number.isNaN(e.getTime()),a=e=>new Date(e.getFullYear(),e.getMonth(),e.getDate()),o=(e,t)=>new Date(e.getFullYear(),e.getMonth(),e.getDate()+t),s=e=>new Date(e.getFullYear(),e.getMonth(),1),c=(e,t)=>new Date(e,t+1,0).getDate(),l=(e,t)=>new Date(e.getFullYear(),e.getMonth()+t,Math.min(e.getDate(),c(e.getFullYear(),e.getMonth()+t))),u=(e,t)=>!!e&&!!t&&e.getTime()===t.getTime(),d=(e,t)=>e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth(),f=(e,t,n)=>t&&e<t?t:n&&e>n?n:e,p=e=>String(e).padStart(2,`0`),ee=e=>`${String(e.getFullYear()).padStart(4,`0`)}-${p(e.getMonth()+1)}-${p(e.getDate())}`;function te(e,t){let n=s(e),r=o(n,-((n.getDay()-t+7)%7));return Array.from({length:6},(e,t)=>Array.from({length:7},(e,n)=>o(r,t*7+n)))}function ne(e){if(e)try{return Intl.getCanonicalLocales(e)[0]}catch{return}}var m=new Set([`US`,`CA`,`MX`,`BR`,`JP`,`KR`,`TW`,`HK`,`IL`,`PH`,`IN`,`ZA`,`SA`,`PE`,`CO`,`VE`,`GT`,`PR`]);function re(e){try{let t=new Intl.Locale(e??new Intl.DateTimeFormat().resolvedOptions().locale),n=t.getWeekInfo?.()??t.weekInfo;if(n&&n.firstDay>=1&&n.firstDay<=7)return n.firstDay%7;let r=t.maximize().region;return r&&m.has(r)?0:1}catch{return 1}}function h({value:e,defaultValue:t=null,onChange:c,min:p,max:m,isDateDisabled:h,locale:_,weekStartsOn:v,placeholder:y=`Pick a date`,label:b,hint:ue,error:x,optional:de=!1,size:S=`md`,disabled:C=!1,name:w,required:fe,today:T,defaultOpen:pe=!1,id:me,className:he,"aria-label":E,ref:D}){let O=(0,n.useId)(),k=me??`${O}-trigger`,ge=`${O}-panel`,_e=`${O}-label`,A=`${O}-title`,ve=`${O}-message`,j=ne(_),M=(0,n.useMemo)(()=>{let e=e=>new Intl.DateTimeFormat(j,{...e,calendar:`gregory`});return{value:e({weekday:`short`,month:`short`,day:`numeric`,year:`numeric`}),month:e({month:`long`,year:`numeric`}),long:e({weekday:`long`,month:`long`,day:`numeric`,year:`numeric`}),day:t=>e({day:`numeric`}).formatToParts(t).find(e=>e.type===`day`)?.value??String(t.getDate()),wdShort:e({weekday:`short`}),wdNarrow:e({weekday:`narrow`}),wdLong:e({weekday:`long`})}},[j]),N=v!=null&&v>=0&&v<=6?Math.floor(v):re(j),P=i(T)?a(T).getTime():void 0,F=(0,n.useMemo)(()=>P==null?a(new Date):new Date(P),[P]),I=i(p)?a(p):void 0,L=i(m)&&(!I||a(m)>=I)?a(m):void 0,R=e=>!!I&&e<I||!!L&&e>L||!!h?.(e),[ye,be]=(0,n.useState)(()=>i(t)?a(t):null),z=e===void 0?ye:i(e)?a(e):null,B=()=>f(z??F,I,L),[V,xe]=(0,n.useState)(pe&&!C),[H,U]=(0,n.useState)(B),[W,G]=(0,n.useState)(()=>s(B())),[Se,Ce]=(0,n.useState)(1),K=(0,n.useRef)(null),q=(0,n.useRef)(null),J=(0,n.useRef)(!1),we=!!x,Y=g(x)?x:g(ue)?ue:null,Te=ie.includes(S)?S:`md`,X=()=>{if(C)return;let e=B();U(e),G(s(e)),J.current=!0,xe(!0)},Z=(e=!0)=>{xe(!1),J.current=!1,e&&K.current?.focus({preventScroll:!0})},Ee=t=>{R(t)||(e===void 0&&be(t),u(t,z)||c?.(t),Z())},De=e=>{let t=s(e);t.getTime()!==W.getTime()&&(Ce(t>W?1:-1),G(t))},Oe=e=>{J.current=!1;let t=new Date(W.getFullYear(),W.getMonth()+e,1);U(f(l(H,e),I,L)),Ce(e>0?1:-1),G(t)},ke=!I||s(I)<W,Ae=!L||s(L)>W;(0,n.useLayoutEffect)(()=>{let e=q.current;if(!V||!e)return;`showPopover`in e&&!e.matches(`:popover-open`)&&e.showPopover();let t=()=>{let t=K.current;t&&ae(e,t)};return t(),window.addEventListener(`resize`,t),window.addEventListener(`scroll`,t,!0),()=>{window.removeEventListener(`resize`,t),window.removeEventListener(`scroll`,t,!0),`hidePopover`in e&&e.isConnected&&e.matches(`:popover-open`)&&e.hidePopover()}},[V]),(0,n.useLayoutEffect)(()=>{V&&J.current&&q.current?.querySelector(`[data-day="${H.getTime()}"]`)?.focus({preventScroll:!0})},[V,H,W]),(0,n.useEffect)(()=>{if(!V)return;let e=e=>{let t=e.target;K.current?.contains(t)||q.current?.contains(t)||Z(!1)};return document.addEventListener(`pointerdown`,e,!0),()=>document.removeEventListener(`pointerdown`,e,!0)},[V]);let je=e=>{let t=getComputedStyle(e.currentTarget).direction===`rtl`?-1:1,n=null;switch(e.key){case`ArrowLeft`:n=o(H,-t);break;case`ArrowRight`:n=o(H,t);break;case`ArrowUp`:n=o(H,-7);break;case`ArrowDown`:n=o(H,7);break;case`PageUp`:n=l(H,e.shiftKey?-12:-1);break;case`PageDown`:n=l(H,e.shiftKey?12:1);break;case`Home`:n=o(H,-((H.getDay()-N+7)%7));break;case`End`:n=o(H,6-(H.getDay()-N+7)%7);break;case`Enter`:case` `:e.preventDefault(),Ee(H);return;default:return}e.preventDefault(),n=f(n,I,L),J.current=!0,U(n),De(n)},Q=te(W,N),$=Q.flat(),Me=$.some(e=>u(e,H))?H:$.find(e=>d(e,W)&&!R(e))??$.find(e=>d(e,W)),Ne=Q[0].map(e=>{let t=M.wdShort.format(e).replace(/\.$/,``),n=/^\p{Script=Latin}/u.test(t)?t.slice(0,2):t.length>3?M.wdNarrow.format(e):t;return{key:e.getDay(),text:n,long:M.wdLong.format(e)}});return(0,r.jsxs)(`div`,{className:[`ui-dpk`,he].filter(Boolean).join(` `),"data-size":Te,"data-open":V||void 0,"data-invalid":we||void 0,"data-disabled":C||void 0,children:[(0,r.jsx)(`style`,{href:`ui-date-picker`,precedence:`default`,children:le}),b!=null&&(0,r.jsxs)(`div`,{className:`ui-dpk__head`,children:[(0,r.jsx)(`label`,{className:`ui-dpk__label`,id:_e,htmlFor:k,children:b}),de&&(0,r.jsx)(`span`,{className:`ui-dpk__optional`,children:`Optional`})]}),(0,r.jsxs)(`button`,{ref:e=>{K.current=e,typeof D==`function`?D(e):D&&(D.current=e)},id:k,type:`button`,className:`ui-dpk__trigger`,"aria-haspopup":`dialog`,"aria-expanded":V,"aria-controls":V?ge:void 0,"aria-label":E?`${E}, ${z?M.long.format(z):y}`:void 0,"aria-labelledby":E||b==null?void 0:`${_e} ${k}`,"aria-describedby":Y?ve:void 0,"aria-invalid":we||void 0,"aria-required":fe||void 0,disabled:C,onClick:()=>V?Z():X(),onKeyDown:e=>{!V&&(e.key===`ArrowDown`||e.key===`ArrowUp`)?(e.preventDefault(),X()):V&&e.key===`Escape`&&(e.preventDefault(),Z())},children:[(0,r.jsx)(`span`,{className:`ui-dpk__icon`,"aria-hidden":`true`,children:(0,r.jsx)(oe,{})}),(0,r.jsx)(`span`,{className:`ui-dpk__value`,"data-empty":z?void 0:``,children:z?M.value.format(z):y},z?z.getTime():`empty`),(0,r.jsx)(`span`,{className:`ui-dpk__chevron`,"aria-hidden":`true`,children:(0,r.jsx)(ce,{})})]}),w&&(0,r.jsx)(`input`,{type:`hidden`,name:w,value:z?ee(z):``}),V&&(0,r.jsxs)(`div`,{ref:q,id:ge,className:`ui-dpk__panel`,role:`dialog`,"aria-modal":`false`,"aria-labelledby":A,popover:`manual`,onKeyDown:e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),Z())},onBlur:e=>{let t=e.relatedTarget;t&&!q.current?.contains(t)&&!K.current?.contains(t)&&Z(!1)},children:[(0,r.jsxs)(`div`,{className:`ui-dpk__nav`,children:[(0,r.jsx)(`button`,{type:`button`,className:`ui-dpk__arrow`,"aria-label":`Previous month`,disabled:!ke,onClick:()=>Oe(-1),children:(0,r.jsx)(se,{d:`M15 6C15 6 9 10.42 9 12C9 13.58 15 18 15 18`})}),(0,r.jsx)(`div`,{className:`ui-dpk__title`,id:A,"aria-live":`polite`,children:(0,r.jsx)(`span`,{"data-dir":Se,children:M.month.format(W)},W.getTime())}),(0,r.jsx)(`button`,{type:`button`,className:`ui-dpk__arrow`,"aria-label":`Next month`,disabled:!Ae,onClick:()=>Oe(1),children:(0,r.jsx)(se,{d:`M9 6C9 6 15 10.42 15 12C15 13.58 9 18 9 18`})})]}),(0,r.jsxs)(`div`,{role:`grid`,"aria-labelledby":A,className:`ui-dpk__grid`,onKeyDown:je,onPointerDown:()=>J.current=!1,children:[(0,r.jsx)(`div`,{role:`row`,className:`ui-dpk__weekdays`,children:Ne.map(e=>(0,r.jsx)(`span`,{role:`columnheader`,"aria-label":e.long,className:`ui-dpk__weekday`,children:(0,r.jsx)(`abbr`,{title:e.long,children:e.text})},e.key))}),(0,r.jsx)(`div`,{className:`ui-dpk__weeks`,"data-dir":Se,children:Q.map((e,t)=>(0,r.jsx)(`div`,{role:`row`,className:`ui-dpk__week`,children:e.map(e=>{let t=u(e,z),n=R(e);return(0,r.jsx)(`span`,{role:`gridcell`,"aria-selected":t,className:`ui-dpk__cell`,children:(0,r.jsx)(`button`,{type:`button`,className:`ui-dpk__day`,"data-day":e.getTime(),"data-outside":!d(e,W)||void 0,"data-chosen":t||void 0,tabIndex:u(e,Me)?0:-1,"aria-label":M.long.format(e),"aria-current":u(e,F)?`date`:void 0,"aria-disabled":n||void 0,onClick:()=>Ee(e),onFocus:()=>u(e,H)||U(e),children:M.day(e)})},e.getTime())})},t))},W.getTime())]})]}),Y&&(0,r.jsx)(`p`,{className:`ui-dpk__message`,id:ve,"aria-live":g(x)?`polite`:void 0,children:Y},g(x)?`error`:`hint`)]})}var ie=[`sm`,`md`,`lg`],g=e=>e!=null&&typeof e!=`boolean`&&e!==``;function ae(e,t){let n=t.getBoundingClientRect(),r=document.documentElement.clientWidth||window.innerWidth,i=window.innerHeight,a=e.offsetWidth,o=e.offsetHeight,s=i-n.bottom-6-8,c=n.top-6-8,l=s<o&&c>s,u=getComputedStyle(t).direction===`rtl`,d=Math.min(Math.max(8,u?n.right-a:n.left),Math.max(8,r-8-a)),f=l?Math.max(8,n.top-6-o):n.bottom+6;e.style.left=`${Math.round(d)}px`,e.style.top=`${Math.round(f)}px`,e.toggleAttribute(`data-up`,l)}function oe(){return(0,r.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`16`,height:`16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,r.jsx)(`path`,{d:`M16 2V6M8 2V6`}),(0,r.jsx)(`path`,{d:`M13 4H11C7.23 4 5.34 4 4.17 5.17C3 6.34 3 8.23 3 12V14C3 17.77 3 19.66 4.17 20.83C5.34 22 7.23 22 11 22H13C16.77 22 18.66 22 19.83 20.83C21 19.66 21 17.77 21 14V12C21 8.23 21 6.34 19.83 5.17C18.66 4 16.77 4 13 4Z`}),(0,r.jsx)(`path`,{d:`M3 10H21`}),(0,r.jsx)(`path`,{d:`M12 14H12.01M12 18H12.01M7.5 14H7.51M7.5 18H7.51M16.5 14H16.51`,strokeWidth:`2`})]})}function se({d:e}){return(0,r.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`16`,height:`16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,r.jsx)(`path`,{d:e})})}function ce(){return(0,r.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`14`,height:`14`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,r.jsx)(`path`,{d:`M18 9C18 9 13.58 15 12 15C10.42 15 6 9 6 9`})})}var le=`
/* Colors and motion as variables – override them on .ui-dpk (see Theming in the docs) */
.ui-dpk {
  --ui-dpk-title: var(--aui-ink, #171717);
  --ui-dpk-strong: var(--aui-ink, #171717);
  --ui-dpk-ink: var(--aui-ink, #171717);
  --ui-dpk-subtle: var(--aui-muted, #8f8f8f);
  --ui-dpk-faint: var(--aui-placeholder, #c4c4c7);
  --ui-dpk-icon: var(--aui-muted, #8f8f8f);
  --ui-dpk-surface: var(--aui-surface, #ffffff);
  --ui-dpk-card: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-dpk-line: var(--aui-border, #e6e6e8);
  --ui-dpk-edge: var(--aui-border-strong, #d4d4d8);
  --ui-dpk-edge-open: var(--aui-border-strong, #b4b4bb);
  --ui-dpk-hover: var(--aui-subtle, #f2f2f3);
  --ui-dpk-readonly: #fafafa;
  /* The chosen day: a blue chip */
  --ui-dpk-accent: var(--aui-blue, #4fb0fe);
  --ui-dpk-on-accent: #ffffff;
  --ui-dpk-shadow-pop: var(--aui-shadow-popover, 0 0 0 1px rgba(0, 0, 0, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.18), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-dpk-danger: var(--aui-danger, #c4320a);
  --ui-dpk-danger-edge: #ff8a7a;
  --ui-dpk-danger-wash: color-mix(in srgb, var(--aui-red, #f04438) 4%, transparent);
  --ui-dpk-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-dpk-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-dpk-spring: cubic-bezier(0.34, 1.56, 0.64, 1);

  --h: 36px;
  --px: 12px;
  --fs: 13.5px;
  --radius: var(--aui-radius, 10px);
  --cell: 34px;

  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  color: var(--ui-dpk-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-dpk[data-size="sm"] { --h: 32px; --px: 10px; --fs: 13px; --radius: calc(var(--aui-radius, 10px) - 1px); }
.ui-dpk[data-size="lg"] { --h: 40px; --px: 14px; --fs: 14px; --radius: calc(var(--aui-radius, 10px) + 2px); }
/* Touch screens: a comfortable tap height, 16px text and bigger days */
@media (pointer: coarse) {
  .ui-dpk { --fs: 16px; --cell: 40px; }
  .ui-dpk[data-size="sm"] { --h: 36px; }
  .ui-dpk[data-size="md"] { --h: 40px; }
  .ui-dpk[data-size="lg"] { --h: 44px; }
}
.ui-dpk *, .ui-dpk *::before, .ui-dpk *::after { box-sizing: border-box; }
:where(.ui-dpk) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
:where(.ui-dpk) svg { display: block; flex: none; }
.ui-dpk button:focus-visible { outline: 2px solid var(--ui-dpk-focus); outline-offset: 2px; }

.ui-dpk__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; padding: 0 2px; }
.ui-dpk__label { min-width: 0; font-size: 13px; font-weight: 500; color: var(--ui-dpk-title); overflow-wrap: anywhere; cursor: default; }
.ui-dpk__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-dpk-subtle); }

/* The field: the Text Field's look – white with a 1px gray edge that darkens on hover and while open */
.ui-dpk__trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: var(--h);
  min-width: 0;
  padding: 0 calc(var(--px) - 2px) 0 var(--px);
  border-radius: var(--radius);
  background: var(--ui-dpk-surface);
  box-shadow: 0 0 0 1px var(--ui-dpk-line), 0 1px 2px rgba(0, 0, 0, 0.04);
  font-size: var(--fs);
  color: var(--ui-dpk-ink);
  text-align: start;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
.ui-dpk__trigger:hover { box-shadow: 0 0 0 1px var(--ui-dpk-edge), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-dpk[data-open] .ui-dpk__trigger { box-shadow: 0 0 0 1px var(--ui-dpk-edge-open), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-dpk[data-invalid] .ui-dpk__trigger { background: var(--ui-dpk-danger-wash); box-shadow: 0 0 0 1px var(--ui-dpk-danger-edge), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-dpk__trigger:disabled { background: var(--ui-dpk-readonly); box-shadow: 0 0 0 1px var(--ui-dpk-line); cursor: not-allowed; }
.ui-dpk[data-disabled] { opacity: 0.55; }
.ui-dpk__icon, .ui-dpk__chevron { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-dpk-icon); }
.ui-dpk__chevron { transition: transform 240ms var(--ui-dpk-ease); }
.ui-dpk[data-open] .ui-dpk__chevron { transform: rotate(180deg); }
.ui-dpk__value { flex: 1; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-variant-numeric: tabular-nums; animation: ui-dpk-value 260ms var(--ui-dpk-ease) both; }
.ui-dpk__value[data-empty] { color: var(--ui-dpk-faint); animation: none; }

/* The card: white in the top layer, a 1px edge and a deeper drop */
.ui-dpk__panel {
  position: fixed;
  inset: auto;
  z-index: 1000;
  width: calc(var(--cell) * 7 + 20px);
  max-width: calc(100vw - 16px);
  margin: 0;
  padding: 10px;
  border: 0;
  border-radius: 16px;
  background: var(--ui-dpk-card);
  box-shadow: var(--ui-dpk-shadow-pop);
  color: var(--ui-dpk-ink);
  font: inherit;
  font-size: 13px;
  overflow: hidden;
  transform-origin: top left;
  animation: ui-dpk-open 220ms var(--ui-dpk-ease) both;
}
.ui-dpk__panel:dir(rtl) { transform-origin: top right; }
.ui-dpk__panel[data-up] { transform-origin: bottom left; animation-name: ui-dpk-open-up; }
.ui-dpk__panel::backdrop { display: none; }

/* Month name between the two arrows */
.ui-dpk__nav { display: flex; align-items: center; gap: 4px; height: 30px; margin-bottom: 4px; }
.ui-dpk__title { flex: 1; min-width: 0; overflow: hidden; text-align: center; font-size: 13.5px; font-weight: 600; white-space: nowrap; color: var(--ui-dpk-strong); }
.ui-dpk__title > span { display: block; overflow: hidden; text-overflow: ellipsis; animation: ui-dpk-fade 240ms var(--ui-dpk-ease) both; }
.ui-dpk__arrow { display: grid; flex: none; place-items: center; width: 30px; height: 30px; border-radius: 9px; color: var(--ui-dpk-icon); transition: background-color 140ms ease, color 140ms ease; }
.ui-dpk__arrow:hover:not(:disabled) { background: var(--ui-dpk-hover); color: var(--ui-dpk-ink); }
.ui-dpk__arrow:disabled { opacity: 0.35; cursor: default; }
.ui-dpk__arrow:dir(rtl) svg { transform: scaleX(-1); }

/* The month: weekday heads and six weeks of days that touch */
.ui-dpk__grid { display: grid; }
.ui-dpk__weekdays, .ui-dpk__week { display: grid; grid-template-columns: repeat(7, minmax(0, var(--cell))); justify-content: center; }
.ui-dpk__weekday { height: 26px; overflow: hidden; font-size: 11px; font-weight: 500; line-height: 26px; text-align: center; white-space: nowrap; color: var(--ui-dpk-subtle); }
.ui-dpk__weekday abbr { text-decoration: none; cursor: default; }
.ui-dpk__weeks { animation: ui-dpk-slide 300ms var(--ui-dpk-ease) both; }
.ui-dpk__weeks[data-dir="-1"] { animation-name: ui-dpk-slide-back; }
.ui-dpk__cell { display: grid; height: var(--cell); }
.ui-dpk__day {
  position: relative;
  margin: 2px;
  border-radius: 9px;
  font-size: 12.5px;
  line-height: 20px;
  font-variant-numeric: tabular-nums;
  color: var(--ui-dpk-ink);
  transition: background-color 200ms ease, color 200ms ease, transform 160ms var(--ui-dpk-ease);
}
.ui-dpk__day:hover:not([aria-disabled]):not([data-chosen]) { background: var(--ui-dpk-hover); }
.ui-dpk__day:active:not([aria-disabled]) { transform: scale(0.94); }
/* Days of the months around: quieter, still a press away */
.ui-dpk__day[data-outside] { color: var(--ui-dpk-subtle); }
.ui-dpk__day[aria-disabled] { color: var(--ui-dpk-faint); cursor: default; }
/* The days touch each other: their ring sits inside */
.ui-dpk .ui-dpk__day:focus-visible { outline-offset: -2px; }
/* Today: a small dot under the number */
.ui-dpk__day[aria-current="date"] { font-weight: 600; }
.ui-dpk__day[aria-current="date"]::after { content: ""; position: absolute; left: 50%; bottom: 4px; width: 3px; height: 3px; margin-left: -1.5px; border-radius: 50%; background: currentColor; opacity: 0.55; }
/* The chosen day: a blue chip that pops in */
.ui-dpk__day[data-chosen] { background: var(--ui-dpk-accent); color: var(--ui-dpk-on-accent); font-weight: 600; animation: ui-dpk-pick 380ms var(--ui-dpk-spring); }
.ui-dpk__day[data-chosen][aria-current="date"]::after { opacity: 0.85; }

.ui-dpk__message { margin: 0; padding: 0 2px; font-size: 12.5px; line-height: 17px; color: var(--ui-dpk-subtle); overflow-wrap: anywhere; animation: ui-dpk-message 260ms var(--ui-dpk-ease); }
.ui-dpk[data-invalid] .ui-dpk__message { color: var(--ui-dpk-danger); }

@keyframes ui-dpk-open { from { opacity: 0; transform: translateY(-4px) scale(0.98); } }
@keyframes ui-dpk-open-up { from { opacity: 0; transform: translateY(4px) scale(0.98); } }
@keyframes ui-dpk-slide { from { opacity: 0; transform: translateX(14px); } }
@keyframes ui-dpk-slide-back { from { opacity: 0; transform: translateX(-14px); } }
@keyframes ui-dpk-fade { from { opacity: 0; } }
@keyframes ui-dpk-value { from { opacity: 0; transform: translateY(4px); filter: blur(2px); } }
@keyframes ui-dpk-pick { 0% { transform: scale(0.82); } 60% { transform: scale(1.06); } 100% { transform: scale(1); } }
@keyframes ui-dpk-message { from { opacity: 0; transform: translateY(-3px); filter: blur(2px); } }

@media (prefers-reduced-motion: reduce) {
  .ui-dpk *, .ui-dpk *::before, .ui-dpk *::after { animation-duration: 1ms !important; transition-duration: 1ms !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-dpk {
  --ui-dpk-title: var(--aui-ink, #ededed);
  --ui-dpk-strong: var(--aui-ink, #ededed);
  --ui-dpk-ink: var(--aui-ink, #ededed);
  --ui-dpk-subtle: var(--aui-muted, #8b8b92);
  --ui-dpk-faint: var(--aui-placeholder, #4a4a50);
  --ui-dpk-icon: var(--aui-muted, #8b8b92);
  --ui-dpk-surface: var(--aui-surface, #19191b);
  --ui-dpk-card: var(--aui-overlay, var(--aui-surface, #19191b));
  --ui-dpk-line: var(--aui-border, #2a2a2e);
  --ui-dpk-edge: var(--aui-border-strong, #3a3a40);
  --ui-dpk-edge-open: var(--aui-border-strong, #4e4e55);
  --ui-dpk-hover: var(--aui-subtle, #232326);
  --ui-dpk-readonly: #151517;
  --ui-dpk-accent: var(--aui-blue, #4fb0fe);
  --ui-dpk-on-accent: #0d0d10;
  --ui-dpk-shadow-pop: var(--aui-shadow-popover, 0 0 0 1px rgba(255, 255, 255, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.6));
  --ui-dpk-danger: var(--aui-danger, #ff8a7a);
  --ui-dpk-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 45%, transparent);
  --ui-dpk-danger-wash: color-mix(in srgb, var(--aui-red, #ff6b5f) 6%, transparent);
  --ui-dpk-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`,_=e=>e.getDay()===0||e.getDay()===6,v=e=>{let t=new Date;return t.setHours(0,0,0,0),t.setDate(t.getDate()+e),t},y=()=>{let e=v(1);for(;_(e);)e=new Date(e.getFullYear(),e.getMonth(),e.getDate()+1);return e};function b(){let[e,t]=(0,n.useState)(y),[i,a]=(0,n.useState)(null);return(0,r.jsx)(`div`,{className:`dpk-demo`,children:(0,r.jsx)(`div`,{className:`dpk-demo__tray`,children:(0,r.jsxs)(`form`,{className:`dpk-demo__card`,onSubmit:e=>e.preventDefault(),children:[(0,r.jsx)(h,{label:`First run`,value:e,onChange:t,min:v(0),isDateDisabled:_,hint:`Research Agent only runs on weekdays.`}),(0,r.jsx)(h,{label:`Stop after`,optional:!0,value:i,onChange:a,min:e??v(0),placeholder:`Keeps running`})]})})})}export{b as default};
export { h as __InnerComponent };

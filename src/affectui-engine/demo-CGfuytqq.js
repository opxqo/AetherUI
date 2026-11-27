import{t as e}from"./react-BkAXpnfr.js";import{t}from"./jsx-runtime-CTsRTJUX.js";/* empty css             */var n=e(),r=t(),i=1440,a=e=>String(e).padStart(2,`0`),o=e=>{let t=typeof e==`string`?e.trim().match(/^(\d{1,2}):(\d{2})(?::\d{2}(?:\.\d+)?)?$/):null;if(!t)return null;let n=Number(t[1]),r=Number(t[2]);return n<24&&r<60?n*60+r:null},s=e=>`${a(Math.floor(e/60))}:${a(e%60)}`,c=e=>e.toLowerCase().replace(/[.\s\u00a0\u202f]/g,``),l=[1632,1776,2406,2534,2662,2790,2918,3046,3174,3302,3430,3664,3792,3872,4160,6112,6160,65296],u=e=>e.replace(/\p{Nd}/gu,e=>{let t=e.codePointAt(0),n=l.find(e=>t>=e&&t<=e+9);return n==null?e:String(t-n)});function d(e){if(e)try{return Intl.getCanonicalLocales(e)[0]}catch{return}}function f(e,t,n){let r=u(e).trim().toLowerCase();if(!r)return null;let i=``,a=``,o,s=0,l=r.match(/^(\D*?)\s*(\d{1,2})(?:\s*[:.h]\s*(\d{2}))?\s*(\D*)$/),d=l?null:r.match(/^(\D*?)\s*(\d{3,4})\s*(\D*)$/);if(l)[,i,,,a]=l,o=Number(l[2]),s=l[3]?Number(l[3]):0;else if(d)[,i,,a]=d,o=Number(d[2].slice(0,-2)),s=Number(d[2].slice(-2));else return null;let f=c(i),p=c(a);if(f&&p)return null;let m=f||p,h=m?t.has(m)?`am`:n.has(m)?`pm`:void 0:null;if(h===void 0||s>59)return null;if(h){if(o<1||o>12)return null;o=o%12+(h===`pm`?12:0)}else if(o===24&&s===0)o=0;else if(o>23)return null;return o*60+s}function p({value:e,defaultValue:t=null,onChange:a,step:l=15,min:p,max:ae,hourCycle:g,locale:oe,placeholder:se,label:_,hint:v,error:y,optional:ce=!1,size:b=`md`,disabled:x=!1,name:le,required:ue,id:de,className:fe,"aria-label":pe,ref:S}){let C=(0,n.useId)(),w=de??`${C}-input`,T=`${C}-list`,E=`${C}-label`,me=`${C}-message`,he=e=>`${C}-option-${e}`,D=d(oe),{format:O,am:ge,pm:_e}=(0,n.useMemo)(()=>{let e=g===12||g===24?g===12:/h1[12]/.test(new Intl.DateTimeFormat(D,{hour:`numeric`}).resolvedOptions().hourCycle??``),t=new Intl.DateTimeFormat(D,{hour:e?`numeric`:`2-digit`,minute:`2-digit`,hourCycle:e?`h12`:`h23`}),n=e=>{let t=new Intl.DateTimeFormat(D,{hour:`numeric`,hourCycle:`h12`}).formatToParts(new Date(2e3,0,1,e)).find(e=>e.type===`dayPeriod`);return t?c(t.value):``};return{format:e=>t.format(new Date(2e3,0,1,Math.floor(e/60),e%60)),am:new Set([`a`,`am`,n(1)].filter(Boolean)),pm:new Set([`p`,`pm`,n(13)].filter(Boolean))}},[D,g]),k=Number.isFinite(l)?Math.min(i,Math.max(1,Math.round(l))):15,A=o(p)??0,j=o(ae),M=j!=null&&j>=A?j:1439,N=(0,n.useMemo)(()=>{let e=[];for(let t=A;t<=M;t+=k)e.push(t);return e},[A,M,k]),[ve,ye]=(0,n.useState)(()=>o(t)),P=e===void 0?ve:o(e),F=P==null?``:O(P),[I,be]=(0,n.useState)(F),[L,R]=(0,n.useState)(!1),[z,B]=(0,n.useState)(!1),[V,H]=(0,n.useState)(-1),[U,xe]=(0,n.useState)(null),W=(0,n.useRef)(!1),G=(0,n.useRef)(!1),K=(0,n.useRef)(null),q=(0,n.useRef)(null),J=(0,n.useRef)(null),Se=L?I:F,Ce=!!y,Y=h(y)?y:h(v)?v:null,we=m.includes(b)?b:`md`,Te=e=>{let t=N.findIndex(t=>t>=e);return t<0?N.length-1:t},Ee=()=>{let e=new Date;return e.getHours()*60+e.getMinutes()},X=e=>{if(x||!N.length)return;let t=P==null?-1:N.indexOf(P);H(e??(t>=0?t:Te(P??Ee()))),W.current=!1,G.current=!0,B(!0)},Z=()=>{B(!1),xe(null)},Q=t=>{e===void 0&&ye(t),t!==P&&a?.(t==null?null:s(t)),R(!1)},De=e=>{e<0||e>=N.length||(Q(N[e]),Z())},Oe=()=>{if(!L)return;let e=I.trim()?f(I,ge,_e):null;I.trim()?e!=null&&e>=A&&e<=M?Q(e):R(!1):Q(null)},ke=e=>{if(be(e),R(!0),W.current=!1,!N.length)return;let t=e.trim()?f(e,ge,_e):null,n=c(u(e)),r=t==null?n?N.findIndex(e=>c(u(O(e))).startsWith(n)):-1:Te(t);z||(G.current=!0,B(!0)),r>=0&&H(r)};(0,n.useLayoutEffect)(()=>{let e=J.current;if(!z||!e)return;`showPopover`in e&&!e.matches(`:popover-open`)&&e.showPopover();let t=t=>{t?.type===`scroll`&&t.target instanceof Node&&e.contains(t.target)||q.current&&ee(e,q.current)};return t(),window.addEventListener(`resize`,t),window.addEventListener(`scroll`,t,!0),()=>{window.removeEventListener(`resize`,t),window.removeEventListener(`scroll`,t,!0),`hidePopover`in e&&e.isConnected&&e.matches(`:popover-open`)&&e.hidePopover()}},[z]),(0,n.useLayoutEffect)(()=>{if(!z||V<0)return;let e=J.current,t=e?.querySelector(`[data-index="${V}"]`);e&&t&&(xe({top:t.offsetTop,height:t.offsetHeight}),G.current?(e.scrollTop=t.offsetTop-(e.clientHeight-t.offsetHeight)/2,G.current=!1):t.scrollIntoView({block:`nearest`}))},[V,z]),(0,n.useEffect)(()=>{if(!z)return;let e=e=>{let t=e.target;q.current?.contains(t)||J.current?.contains(t)||Z()};return document.addEventListener(`pointerdown`,e,!0),()=>document.removeEventListener(`pointerdown`,e,!0)},[z]);let $=e=>{if(!z)return X();W.current=!0,H(t=>Math.min(N.length-1,Math.max(0,(t<0?0:t)+e)))},Ae=e=>{if(x)return;let t=Math.max(1,Math.round(60/k));switch(e.key){case`ArrowDown`:e.preventDefault(),e.altKey&&!z?X():$(1);break;case`ArrowUp`:e.preventDefault(),$(-1);break;case`PageDown`:if(!z)return;e.preventDefault(),$(t);break;case`PageUp`:if(!z)return;e.preventDefault(),$(-t);break;case`Enter`:z&&W.current&&V>=0?(e.preventDefault(),De(V)):(L||z)&&(e.preventDefault(),Oe(),Z());break;case`Escape`:z?(e.preventDefault(),e.stopPropagation(),Z()):L&&(e.preventDefault(),R(!1));break;case`Tab`:Z()}},je=se??O(540);return(0,r.jsxs)(`div`,{className:[`ui-tpk`,fe].filter(Boolean).join(` `),"data-size":we,"data-open":z||void 0,"data-invalid":Ce||void 0,"data-disabled":x||void 0,children:[(0,r.jsx)(`style`,{href:`ui-time-picker`,precedence:`default`,children:ie}),_!=null&&(0,r.jsxs)(`div`,{className:`ui-tpk__head`,children:[(0,r.jsx)(`label`,{className:`ui-tpk__label`,id:E,htmlFor:w,children:_}),ce&&(0,r.jsx)(`span`,{className:`ui-tpk__optional`,children:`Optional`})]}),(0,r.jsxs)(`div`,{ref:q,className:`ui-tpk__box`,onClick:()=>K.current?.focus(),children:[(0,r.jsx)(`span`,{className:`ui-tpk__icon`,"aria-hidden":`true`,children:(0,r.jsx)(te,{})}),(0,r.jsx)(`input`,{ref:e=>{K.current=e,typeof S==`function`?S(e):S&&(S.current=e)},id:w,className:`ui-tpk__input`,type:`text`,role:`combobox`,inputMode:`text`,autoComplete:`off`,autoCorrect:`off`,spellCheck:!1,"aria-autocomplete":`list`,"aria-expanded":z,"aria-controls":T,"aria-activedescendant":z&&V>=0?he(V):void 0,"aria-label":pe,"aria-describedby":Y?me:void 0,"aria-invalid":Ce||void 0,"aria-required":ue||void 0,placeholder:je,disabled:x,value:Se,onChange:e=>ke(e.target.value),onKeyDown:Ae,onPointerDown:()=>!z&&X(),onBlur:()=>{Oe(),Z()}}),(0,r.jsx)(`button`,{type:`button`,className:`ui-tpk__toggle`,tabIndex:-1,"aria-label":z?`Hide times`:`Show times`,disabled:x,onPointerDown:e=>e.preventDefault(),onClick:e=>{e.stopPropagation(),K.current?.focus(),z?Z():X()},children:(0,r.jsx)(ne,{})})]}),le&&(0,r.jsx)(`input`,{type:`hidden`,name:le,value:P==null?``:s(P)}),z&&(0,r.jsxs)(`div`,{ref:J,id:T,className:`ui-tpk__list`,role:`listbox`,"aria-labelledby":_==null?void 0:E,"aria-label":_==null?pe??`Times`:void 0,popover:`manual`,children:[U&&(0,r.jsx)(`span`,{className:`ui-tpk__glow`,"aria-hidden":`true`,style:{transform:`translateY(${U.top}px)`,height:U.height}}),N.map((e,t)=>(0,r.jsxs)(`div`,{id:he(t),className:`ui-tpk__option`,role:`option`,"data-index":t,"aria-selected":e===P,"data-active":t===V||void 0,onPointerMove:()=>{W.current=!0,t!==V&&H(t)},onPointerDown:e=>e.preventDefault(),onClick:()=>De(t),children:[(0,r.jsx)(`span`,{className:`ui-tpk__time`,children:O(e)}),(0,r.jsx)(`span`,{className:`ui-tpk__check`,"aria-hidden":`true`,children:e===P&&(0,r.jsx)(re,{})})]},e))]}),Y&&(0,r.jsx)(`p`,{className:`ui-tpk__message`,id:me,"aria-live":h(y)?`polite`:void 0,children:Y},h(y)?`error`:`hint`)]})}var m=[`sm`,`md`,`lg`],h=e=>e!=null&&typeof e!=`boolean`&&e!==``;function ee(e,t){let n=t.getBoundingClientRect(),r=document.documentElement.clientWidth||window.innerWidth,i=window.innerHeight,a=Math.min(Math.max(n.width,120),r-16);e.style.width=`${a}px`;let o=Math.min(e.scrollHeight,264),s=i-n.bottom-4-8,c=n.top-4-8,l=s<Math.min(o,160)&&c>s,u=Math.max(120,Math.min(264,l?c:s));e.style.maxHeight=`${u}px`;let d=Math.min(o,u);e.style.left=`${Math.round(Math.min(Math.max(8,n.left),r-8-a))}px`,e.style.top=`${Math.round(l?n.top-4-d:n.bottom+4)}px`,e.toggleAttribute(`data-up`,l)}function te(){return(0,r.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`16`,height:`16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,r.jsx)(`circle`,{cx:`12`,cy:`12`,r:`10`}),(0,r.jsx)(`path`,{d:`M12 8V12L14 14`})]})}function ne(){return(0,r.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`14`,height:`14`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,r.jsx)(`path`,{d:`M18 9C18 9 13.58 15 12 15C10.42 15 6 9 6 9`})})}function re(){return(0,r.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`14`,height:`14`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,r.jsx)(`path`,{className:`ui-tpk__tick`,d:`M5 14L8.5 17.5L19 6.5`,pathLength:1})})}var ie=`
/* Colors and motion as variables – override them on .ui-tpk (see Theming in the docs) */
.ui-tpk {
  --ui-tpk-title: var(--aui-ink, #171717);
  --ui-tpk-ink: var(--aui-ink, #171717);
  --ui-tpk-subtle: var(--aui-muted, #8f8f8f);
  --ui-tpk-faint: var(--aui-placeholder, #b5b5b5);
  --ui-tpk-icon: var(--aui-muted, #8f8f8f);
  --ui-tpk-surface: var(--aui-surface, #ffffff);
  --ui-tpk-menu: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-tpk-line: var(--aui-border, #e6e6e8);
  --ui-tpk-edge: var(--aui-border-strong, #d4d4d8);
  --ui-tpk-edge-focus: var(--aui-border-strong, #b4b4bb);
  --ui-tpk-glow: #f4f4f5;
  --ui-tpk-readonly: #fafafa;
  --ui-tpk-shadow-menu: var(--aui-shadow-popover, 0 0 0 1px rgba(0, 0, 0, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.18), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-tpk-danger: var(--aui-danger, #c4320a);
  --ui-tpk-danger-edge: #ff8a7a;
  --ui-tpk-danger-wash: color-mix(in srgb, var(--aui-red, #f04438) 4%, transparent);
  --ui-tpk-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tpk-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  --h: 36px;
  --px: 12px;
  --fs: 13.5px;
  --radius: var(--aui-radius, 10px);

  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  color: var(--ui-tpk-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-tpk[data-size="sm"] { --h: 32px; --px: 10px; --fs: 13px; --radius: calc(var(--aui-radius, 10px) - 1px); }
.ui-tpk[data-size="lg"] { --h: 40px; --px: 14px; --fs: 14px; --radius: calc(var(--aui-radius, 10px) + 2px); }
/* Touch screens: a comfortable tap height, and 16px text so iOS doesn't zoom in on focus */
@media (pointer: coarse) {
  .ui-tpk { --fs: 16px; }
  .ui-tpk[data-size="sm"] { --h: 36px; }
  .ui-tpk[data-size="md"] { --h: 40px; }
  .ui-tpk[data-size="lg"] { --h: 44px; }
}
.ui-tpk *, .ui-tpk *::before, .ui-tpk *::after { box-sizing: border-box; }

.ui-tpk__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; padding: 0 2px; }
.ui-tpk__label { min-width: 0; font-size: 13px; font-weight: 500; color: var(--ui-tpk-title); overflow-wrap: anywhere; cursor: default; }
.ui-tpk__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-tpk-subtle); }

/* The field: white with a 1px gray edge; hover and typing only darken that edge – no ring on a text field */
.ui-tpk__box {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: var(--h);
  min-width: 0;
  padding: 0 calc(var(--px) - 6px) 0 var(--px);
  border-radius: var(--radius);
  background: var(--ui-tpk-surface);
  box-shadow: 0 0 0 1px var(--ui-tpk-line), 0 1px 2px rgba(0, 0, 0, 0.04);
  cursor: text;
  transition: box-shadow 160ms ease, background-color 160ms ease;
}
.ui-tpk__box:hover { box-shadow: 0 0 0 1px var(--ui-tpk-edge), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-tpk__box:focus-within, .ui-tpk[data-open] .ui-tpk__box { box-shadow: 0 0 0 1px var(--ui-tpk-edge-focus), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-tpk[data-invalid] .ui-tpk__box { background: var(--ui-tpk-danger-wash); box-shadow: 0 0 0 1px var(--ui-tpk-danger-edge), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-tpk[data-disabled] .ui-tpk__box { background: var(--ui-tpk-readonly); box-shadow: 0 0 0 1px var(--ui-tpk-line); cursor: not-allowed; }
.ui-tpk[data-disabled] { opacity: 0.55; }
.ui-tpk__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-tpk-icon); }
.ui-tpk__icon svg { display: block; }
.ui-tpk__input {
  flex: 1;
  width: 100%;
  min-width: 0;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: none;
  background: none;
  font: inherit;
  font-size: var(--fs);
  font-variant-numeric: tabular-nums;
  color: var(--ui-tpk-ink);
  text-overflow: ellipsis;
}
.ui-tpk__input::placeholder { color: var(--ui-tpk-faint); opacity: 1; }
.ui-tpk__input:disabled { cursor: not-allowed; }
.ui-tpk__toggle {
  display: grid;
  flex: none;
  place-items: center;
  width: 26px;
  height: 26px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background: none;
  color: var(--ui-tpk-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-tpk__toggle svg { display: block; transition: transform 240ms var(--ui-tpk-ease); }
.ui-tpk__toggle:hover:not(:disabled) { background: var(--ui-tpk-glow); color: var(--ui-tpk-ink); }
.ui-tpk__toggle:focus-visible { outline: 2px solid var(--ui-tpk-focus); outline-offset: -2px; }
.ui-tpk__toggle:disabled { cursor: not-allowed; }
.ui-tpk[data-open] .ui-tpk__toggle svg { transform: rotate(180deg); }

/* The list: a white card in the top layer, at the field's edge */
.ui-tpk__list {
  position: fixed;
  inset: auto;
  z-index: 1000;
  margin: 0;
  padding: 5px;
  border: 0;
  border-radius: 14px;
  background: var(--ui-tpk-menu);
  box-shadow: var(--ui-tpk-shadow-menu);
  color: var(--ui-tpk-ink);
  font: inherit;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  transform-origin: top center;
  animation: ui-tpk-in 200ms var(--ui-tpk-ease) both;
}
.ui-tpk__list[data-up] { transform-origin: bottom center; animation-name: ui-tpk-in-up; }
.ui-tpk__list::backdrop { display: none; }

/* One soft highlight that glides between the rows */
.ui-tpk__glow {
  position: absolute;
  top: 0;
  left: 5px;
  right: 5px;
  border-radius: 9px;
  background: var(--ui-tpk-glow);
  pointer-events: none;
  transition: transform 180ms var(--ui-tpk-ease), height 180ms var(--ui-tpk-ease);
}

.ui-tpk__option {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  padding: 0 10px;
  border-radius: 9px;
  font-size: 13.5px;
  line-height: 20px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
}
.ui-tpk__time { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-tpk__option[aria-selected="true"] .ui-tpk__time { font-weight: 500; }
.ui-tpk__check { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-tpk-ink); }
.ui-tpk__check svg { display: block; }
.ui-tpk__tick { stroke-dasharray: 1; animation: ui-tpk-draw 280ms 40ms var(--ui-tpk-ease) both; }
@media (pointer: coarse) {
  .ui-tpk__option { height: 40px; font-size: 15px; }
  .ui-tpk__toggle { width: 34px; height: 34px; }
}

.ui-tpk__message { margin: 0; padding: 0 2px; font-size: 12.5px; line-height: 17px; color: var(--ui-tpk-subtle); overflow-wrap: anywhere; animation: ui-tpk-message 260ms var(--ui-tpk-ease); }
.ui-tpk[data-invalid] .ui-tpk__message { color: var(--ui-tpk-danger); }

@keyframes ui-tpk-in { from { opacity: 0; transform: translateY(-4px) scale(0.98); } }
@keyframes ui-tpk-in-up { from { opacity: 0; transform: translateY(4px) scale(0.98); } }
@keyframes ui-tpk-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes ui-tpk-message { from { opacity: 0; transform: translateY(-3px); filter: blur(2px); } }

@media (prefers-reduced-motion: reduce) {
  .ui-tpk *, .ui-tpk *::before, .ui-tpk *::after { animation-duration: 1ms !important; transition-duration: 1ms !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tpk {
  --ui-tpk-title: var(--aui-ink, #ededed);
  --ui-tpk-ink: var(--aui-ink, #ededed);
  --ui-tpk-subtle: var(--aui-muted, #8b8b92);
  --ui-tpk-faint: var(--aui-placeholder, #5c5c63);
  --ui-tpk-icon: var(--aui-muted, #8b8b92);
  --ui-tpk-surface: var(--aui-surface, #19191b);
  --ui-tpk-menu: var(--aui-overlay, var(--aui-surface, #19191b));
  --ui-tpk-line: var(--aui-border, #2a2a2e);
  --ui-tpk-edge: var(--aui-border-strong, #3a3a40);
  --ui-tpk-edge-focus: var(--aui-border-strong, #4e4e55);
  --ui-tpk-glow: #26262a;
  --ui-tpk-readonly: #151517;
  --ui-tpk-shadow-menu: var(--aui-shadow-popover, 0 0 0 1px rgba(255, 255, 255, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.6));
  --ui-tpk-danger: var(--aui-danger, #ff8a7a);
  --ui-tpk-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 45%, transparent);
  --ui-tpk-danger-wash: color-mix(in srgb, var(--aui-red, #ff6b5f) 6%, transparent);
  --ui-tpk-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;function ae(){let[e,t]=(0,n.useState)(`09:30`),[i,a]=(0,n.useState)(null);return(0,r.jsx)(`div`,{className:`tpk-demo`,children:(0,r.jsx)(`div`,{className:`tpk-demo__tray`,children:(0,r.jsxs)(`form`,{className:`tpk-demo__card`,onSubmit:e=>e.preventDefault(),children:[(0,r.jsx)(p,{label:`Run at`,value:e,onChange:t,hint:`Every weekday, in your time zone (Europe/Vienna).`}),(0,r.jsx)(p,{label:`Don't start after`,optional:!0,value:i,onChange:a,step:30,min:e??void 0,placeholder:`Any time`,hint:`A run that would start later waits for the next day.`})]})})})}export{ae as default};
export { p as __InnerComponent };

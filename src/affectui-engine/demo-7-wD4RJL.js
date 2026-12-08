import{t as e}from"./react-BkAXpnfr.js";import{t}from"./jsx-runtime-CTsRTJUX.js";/* empty css             */var n=e(),r=t(),i={read:`Read`,edit:`Edit`,tool:`Tool`,message:`Message`,test:`Tests`,ask:`Question`,done:`Done`,error:`Failed`},a=5,o=14,s=e=>e&&(typeof window>`u`||window.CSS?.supports(`color`,e))?e:void 0,c=14,l=12,u=18,d=9,f=new Intl.DateTimeFormat(`en-US`,{hour:`numeric`,minute:`2-digit`}),p=e=>f.format(e),m=e=>{if(e==null)return;let t=e instanceof Date?e:new Date(e);return Number.isFinite(t.getTime())?t:void 0};function h(e){let t=e.map((e,t)=>({e,i:t,lane:0,joins:[]})),n=new Map;e.forEach((e,t)=>{if(!e.thread)return;let r=n.get(e.thread);r?r.push(t):n.set(e.thread,[t])});let r=t=>{for(let n=t-1;n>=0;n--)if(!e[n].thread)return n},i=(t,n)=>{for(let r=n+1;r<e.length;r++)if(!e[r].thread&&e[r].merges?.includes(t))return r},a;e.forEach((e,n)=>{e.thread||(t[n].from=a,a=n)});let o=[];return[...n].forEach(([e,n])=>{let a=n[0],s=n[n.length-1],c=r(a),l=i(e,s),u=c??a,d=l??1/0,f=1;for(;o.some(e=>e.lane===f&&e.from<d&&u<e.to);)f++;o.push({lane:f,from:u,to:d}),n.forEach((e,r)=>{t[e].lane=f,t[e].from=r===0?c:n[r-1]}),l!==void 0&&t[l].joins.push(s)}),t}var g=9,_=400;function v(e,t,n,r,i){if(e===n)return`M${e} ${t}V${r}`;if(i){let i=Math.max(t,r-d),a=Math.max(t,i-u);return`M${e} ${t}V${a}C${e} ${a+u*.5} ${n} ${i-u*.55} ${n} ${i}V${r}`}let a=Math.min(r,t+d),o=Math.min(r,a+u);return`M${e} ${t}V${a}C${e} ${a+u*.55} ${n} ${o-u*.5} ${n} ${o}V${r}`}var y=[0,120,240,120,240,360,240,360,480],b=e=>{let t=0;for(let n of e)t=t*31+n.charCodeAt(0)>>>0;for(let e=0;e<64;e++){let n=t>>e%26&63,r=[0,1,2].flatMap(e=>{let t=n>>e*2&1;return[t,n>>e*2+1&1,t]});if(r.filter(Boolean).length>=5)return r;t=t*1103515245+12345>>>0}return[1,0,1,0,1,0,1,0,1]};function x({id:e,color:t,busy:n,full:i}){let a=i?[1,1,1,1,1,1,1,1,1]:b(e);return(0,r.jsx)(`span`,{className:`ui-aal__mark`,"data-busy":n||void 0,"data-full":i||void 0,style:t?{"--ui-aal-agent":t}:void 0,"aria-hidden":`true`,children:a.map((e,t)=>(0,r.jsx)(`i`,{"data-on":e?``:void 0,style:{animationDelay:`${y[t]}ms`}},t))})}function S({text:e}){let t=e.split(/(@[\p{L}\p{N}_.-]+)/u);return(0,r.jsx)(r.Fragment,{children:t.map((e,t)=>e.startsWith(`@`)&&e.length>1?(0,r.jsx)(`span`,{className:`ui-aal__at`,children:e},t):(0,r.jsx)(n.Fragment,{children:e},t))})}var C=360,w=.5,T=10;function E({d:e}){let t=w/T;return(0,r.jsx)(`g`,{className:`ui-aal__spark`,children:Array.from({length:T},(n,i)=>(0,r.jsx)(`path`,{d:e,pathLength:1,style:{strokeDasharray:`${t} 3`,strokeOpacity:1-i/T,"--a":`${t*(i+1)}`,"--b":`${t*(i+1)-1-w}`}},i))})}function D({entries:e,agents:t=[],onAnswer:u,title:d=`Activity`,task:f,formatTime:y=p,empty:b=`Nothing happened yet`,className:C}){let w=(0,n.useRef)(null),T=(0,n.useRef)(null),D=(0,n.useRef)(!0),[k,A]=(0,n.useState)([]),[j,M]=(0,n.useState)(o),N=e=>a+e*j,P=(0,n.useRef)(new Set),F=(0,n.useRef)(new Set),I=(0,n.useRef)(!1),L=e.length,R=h(e),z=Math.max(1,...R.map(e=>e.lane+1)),B=e.some(e=>e.status===`running`);(0,n.useLayoutEffect)(()=>{let e=T.current;if(!e)return;let t=()=>{let t=[...e.querySelectorAll(`.ui-aal__entry`)].map(e=>e.offsetTop+l);A(e=>e.length===t.length&&e.every((e,n)=>e===t[n])?e:t),M(e.clientWidth<_?g:o)};t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()}),(0,n.useLayoutEffect)(()=>{let e=w.current;if(!e||!D.current)return;let t=typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches;e.scrollTo({top:e.scrollHeight,behavior:t?`auto`:`smooth`})},[L]),(0,n.useEffect)(()=>{let e=w.current;if(!e)return;let t=()=>D.current=e.scrollHeight-e.scrollTop-e.clientHeight<40;return e.addEventListener(`scroll`,t,{passive:!0}),()=>e.removeEventListener(`scroll`,t)},[L>0]);let V=new Map(t.map(e=>[e.id,e])),H=t.filter(e=>!e.person).length<=1,U=[],W=(e,t)=>{P.current.has(e)||(P.current.add(e),I.current&&F.current.add(e)),U.push({key:e,d:t,fresh:F.current.has(e)})};R.forEach(e=>{if(k[e.i]!==void 0){if(e.from!==void 0&&k[e.from]!==void 0){let t=R[e.from];W(`${t.e.id}>${e.e.id}`,v(N(t.lane),k[t.i],N(e.lane),k[e.i],!1))}e.joins.forEach(t=>{let n=R[t];k[n.i]!==void 0&&W(`${n.e.id}>>${e.e.id}`,v(N(n.lane),k[n.i],N(e.lane),k[e.i],!0))})}});let G=new Set(R.filter(e=>k[e.i]!==void 0&&e.from!==void 0&&F.current.has(`${R[e.from].e.id}>${e.e.id}`)).map(e=>e.e.id));return k.length>0&&(I.current=!0),(0,r.jsxs)(`div`,{className:[`ui-aal`,C].filter(Boolean).join(` `),children:[(0,r.jsx)(`style`,{href:`ui-agent-activity-log`,precedence:`default`,children:O}),(0,r.jsxs)(`div`,{className:`ui-aal__head`,children:[(0,r.jsx)(`span`,{className:`ui-aal__title`,children:d}),f&&(0,r.jsx)(`span`,{className:`ui-aal__task`,children:f}),(0,r.jsx)(`span`,{className:`ui-aal__sum`,"aria-live":`polite`,children:B?(0,r.jsx)(`span`,{className:`ui-aal__live`,children:`Working`}):`${L} ${L===1?`event`:`events`}`})]}),L===0?(0,r.jsx)(`p`,{className:`ui-aal__empty`,children:b}):(0,r.jsx)(`div`,{ref:w,className:`ui-aal__scroll`,tabIndex:0,role:`region`,"aria-label":`${d}${f?` – ${f}`:``}`,children:(0,r.jsxs)(`div`,{ref:T,className:`ui-aal__list`,style:{"--ui-aal-gutter":`${N(z-1)+a+c}px`},children:[(0,r.jsxs)(`svg`,{className:`ui-aal__rail`,width:N(z-1)+a+2,height:`100%`,"aria-hidden":`true`,children:[U.map(e=>(0,r.jsx)(`path`,{className:`ui-aal__wire`,"data-new":e.fresh||void 0,d:e.d,pathLength:1},e.key)),U.map(e=>e.fresh?(0,r.jsx)(E,{d:e.d},`${e.key}-spark`):null),R.map(e=>{if(k[e.i]===void 0)return null;let t=e.e.status===`running`,n=e.e.status===`failed`||e.e.kind===`error`,i=t||!B&&e.i===L-1;return(0,r.jsxs)(`g`,{className:`ui-aal__dot`,"data-new":G.has(e.e.id)||void 0,"data-head":i||void 0,"data-failed":n||void 0,children:[t&&(0,r.jsx)(`circle`,{className:`ui-aal__pulse`,cx:N(e.lane),cy:k[e.i],r:4}),(0,r.jsx)(`circle`,{cx:N(e.lane),cy:k[e.i],r:4})]},`${e.e.id}-dot`)})]}),R.map((e,t)=>{let a=e.e,o=t>0?R[t-1].e.group:void 0,c=a.group&&a.group!==o?a.group:void 0,l=a.agent===void 0?void 0:V.get(a.agent)??{id:a.agent,name:a.agent||`Agent`},d=l&&!l.person&&!H?s(l.color):void 0,f=m(a.at),p=a.status===`running`,h=a.status===`failed`||a.kind===`error`,g=a.kind===`ask`&&!a.answer&&!p,_=a.chip?.href?`a`:`span`;return(0,r.jsxs)(n.Fragment,{children:[c&&(0,r.jsx)(`h3`,{className:`ui-aal__group`,dir:`auto`,children:c}),(0,r.jsxs)(`div`,{className:`ui-aal__entry`,"data-status":a.status??`done`,children:[(0,r.jsxs)(`div`,{className:`ui-aal__body`,children:[(0,r.jsxs)(`p`,{className:`ui-aal__line`,children:[(0,r.jsxs)(`span`,{className:`ui-aal__sr`,children:[i[a.kind]??`Event`,`: `]}),l?(0,r.jsxs)(`span`,{className:`ui-aal__who`,children:[(0,r.jsx)(x,{id:l.id,color:d,busy:p,full:l.person}),(0,r.jsx)(`span`,{className:`ui-aal__name`,dir:`auto`,title:l.name||void 0,children:l.name||`Agent`})]}):null,` `,(0,r.jsx)(`span`,{className:`ui-aal__action`,"data-system":l?void 0:``,dir:`auto`,children:a.action}),` `,a.chip&&(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(_,{className:`ui-aal__chip`,...a.chip.href?{href:a.chip.href,target:`_blank`,rel:`noopener noreferrer`}:{},children:[a.chip.icon&&(0,r.jsx)(`span`,{className:`ui-aal__chip-icon`,children:a.chip.icon}),(0,r.jsx)(`span`,{className:`ui-aal__chip-label`,dir:`auto`,title:a.chip.label,children:a.chip.label})]}),` `]}),a.after&&(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(`span`,{className:`ui-aal__after`,dir:`auto`,children:a.after}),` `]}),a.badge&&(0,r.jsx)(`span`,{className:`ui-aal__badge`,"data-failed":h||void 0,dir:`auto`,title:a.badge,children:a.badge})]}),a.quote!==void 0&&a.quote!==``&&(0,r.jsx)(`blockquote`,{className:`ui-aal__quote`,dir:`auto`,children:(0,r.jsx)(S,{text:a.quote})}),a.kind===`ask`&&a.answer&&(0,r.jsx)(`p`,{className:`ui-aal__answer`,children:a.answer===`approved`?`You approved`:`You said not now`}),g&&u&&(0,r.jsxs)(`div`,{className:`ui-aal__actions`,children:[(0,r.jsx)(`button`,{type:`button`,className:`ui-aal__btn`,"data-primary":``,onClick:()=>u(a,`approved`),children:`Approve`}),(0,r.jsx)(`button`,{type:`button`,className:`ui-aal__btn`,onClick:()=>u(a,`denied`),children:`Not now`})]})]}),f&&(0,r.jsx)(`time`,{className:`ui-aal__time`,dateTime:f.toISOString(),children:y(f)})]})]},a.id)})]})})]})}var O=`
.ui-aal {
  --ui-aal-card: #ffffff;
  --ui-aal-strong: var(--aui-ink, #000000);
  --ui-aal-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-aal-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-aal-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-aal-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-aal-sheet: var(--aui-subtle, rgba(0, 0, 0, 0.04));
  --ui-aal-chip: var(--aui-subtle, rgba(0, 0, 0, 0.05));
  --ui-aal-link: #83c7fe;
  --ui-aal-dot: #83c7fe;
  --ui-aal-head: var(--aui-info, #0070d6);
  --ui-aal-agent: rgba(0, 96, 226, 0.78);
  --ui-aal-mention: var(--aui-info, #0070d6);
  --ui-aal-green: #1f8a3b;
  --ui-aal-green-bg: color-mix(in srgb, #2fb24c 11%, transparent);
  --ui-aal-red: var(--aui-danger, #c4320a);
  --ui-aal-red-dot: var(--aui-red, #f04438);
  --ui-aal-red-bg: color-mix(in srgb, var(--aui-red, #f04438) 9%, transparent);
  --ui-aal-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-aal-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-aal-max: 440px;
  --ui-aal-ease: cubic-bezier(0.32, 0.72, 0.24, 1);
  position: relative;
  box-sizing: border-box;
  display: grid;
  width: 100%;
  border-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  background: var(--aui-surface, var(--ui-aal-card));
  box-shadow: var(--aui-shadow-card, var(--ui-aal-shadow));
  container: ui-aal / inline-size;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 24px;
  color: var(--ui-aal-text);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-aal *, .ui-aal *::before, .ui-aal *::after { box-sizing: border-box; }
.ui-aal svg { display: block; flex: none; }
.ui-aal__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* ----- On top: the title, what the run is for, and how many events – or that it works ----- */
.ui-aal__head { display: flex; align-items: baseline; gap: 8px; min-width: 0; padding: 12px 16px 4px; }
.ui-aal__title { flex: none; max-width: 60%; overflow: hidden; color: var(--ui-aal-strong); font-weight: 500; white-space: nowrap; text-overflow: ellipsis; }
.ui-aal__task { flex: 1 1 0; min-width: 0; overflow: hidden; color: var(--ui-aal-muted); white-space: nowrap; text-overflow: ellipsis; }
.ui-aal__sum { flex: none; margin-left: auto; color: var(--ui-aal-muted); font-size: 12px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.ui-aal__live {
  background: linear-gradient(90deg, var(--ui-aal-muted) 0 40%, var(--ui-aal-faint) 50%, var(--ui-aal-muted) 60% 100%) 0 0 / 250% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: ui-aal-shine 1100ms linear infinite;
}
.ui-aal__empty { margin: 0; padding: 28px 16px 32px; color: var(--ui-aal-muted); text-align: center; }

/* ----- The log: scrolls when it gets long, follows new entries, and fades out under the title ----- */
.ui-aal__scroll {
  max-height: var(--ui-aal-max);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 6px 16px 14px;
  scrollbar-width: thin;
  -webkit-mask: linear-gradient(transparent, #000 10px, #000 calc(100% - 10px), transparent);
  mask: linear-gradient(transparent, #000 10px, #000 calc(100% - 10px), transparent);
}
/* The fade would cut a ring on the log itself – the card wears it */
.ui-aal__scroll:focus-visible { outline: none; }
.ui-aal:has(.ui-aal__scroll:focus-visible) { outline: 2px solid var(--ui-aal-focus); outline-offset: 2px; }
.ui-aal__list { position: relative; }

/* ----- The rail: blue dots, blue lines, lanes forking off for sub-agents and joining back in ----- */
.ui-aal__rail { position: absolute; top: 0; left: 0; overflow: visible; pointer-events: none; }
.ui-aal__wire { fill: none; stroke: var(--ui-aal-link); stroke-width: 1.5; stroke-linecap: round; }
/* A new piece draws itself out, the spark running at its tip */
.ui-aal__wire[data-new] { stroke-dasharray: 1 1; animation: ui-aal-draw ${C}ms cubic-bezier(0.45, 0, 0.25, 1) both; }
.ui-aal__spark { filter: blur(0.4px) drop-shadow(0 0 2.5px var(--ui-aal-head)); }
.ui-aal__spark > path {
  fill: none;
  stroke: var(--ui-aal-head);
  stroke-width: 1.5;
  stroke-linecap: butt;
  stroke-dashoffset: var(--b);
  animation: ui-aal-spark ${Math.round(C*1.35)}ms cubic-bezier(0.45, 0, 0.25, 1) both;
}
.ui-aal__dot { transform-box: fill-box; transform-origin: center; }
/* A new dot lands as the line reaches it */
.ui-aal__dot[data-new] { animation: ui-aal-pop 160ms var(--ui-aal-ease) ${Math.round(C*.8)}ms both; }
.ui-aal__dot circle { fill: var(--ui-aal-dot); stroke: var(--aui-surface, var(--ui-aal-card)); stroke-width: 2; transition: fill 200ms ease; }
.ui-aal__dot[data-head] circle { fill: var(--ui-aal-head); }
.ui-aal__dot[data-failed] circle { fill: var(--ui-aal-red-dot); }
/* The entry the agent works on: a soft ring breathes out of its dot */
.ui-aal__dot circle.ui-aal__pulse { fill: var(--ui-aal-head); stroke: none; transform-box: fill-box; transform-origin: center; animation: ui-aal-pulse 1400ms ease-out infinite; }

/* ----- One sentence per entry, the time on the right ----- */
.ui-aal__entry {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  column-gap: 12px;
  padding: 0 0 12px var(--ui-aal-gutter);
  transition: padding-left 260ms var(--ui-aal-ease);
  animation: ui-aal-in 240ms var(--ui-aal-ease) both;
}
.ui-aal__group {
  margin: 6px 0 6px var(--ui-aal-gutter);
  color: var(--ui-aal-muted);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  transition: margin-left 260ms var(--ui-aal-ease);
  animation: ui-aal-in 240ms var(--ui-aal-ease) both;
}
.ui-aal__entry + .ui-aal__group { margin-top: 10px; }
.ui-aal__body { min-width: 0; }
.ui-aal__line { margin: 0; overflow-wrap: anywhere; }
.ui-aal__who { display: inline-flex; align-items: center; gap: 6px; max-width: 100%; vertical-align: top; }
.ui-aal__name { min-width: 0; overflow: hidden; color: var(--ui-aal-ink); font-weight: 500; white-space: nowrap; text-overflow: ellipsis; }
.ui-aal__action, .ui-aal__after { color: var(--ui-aal-text); }
.ui-aal__action[data-system] { color: var(--ui-aal-ink); font-weight: 500; }
.ui-aal__time { color: var(--ui-aal-muted); font-size: 12px; font-variant-numeric: tabular-nums; white-space: nowrap; }
/* The entry the agent works on: a light band sweeps once over the whole row – words, mark, chip and time – while the
   dot keeps pulsing and the mark keeps twinkling */
.ui-aal__entry[data-status="running"] {
  -webkit-mask: linear-gradient(90deg, #000 0 40%, rgba(0, 0, 0, 0.3) 50%, #000 60% 100%) 0 0 / 250% 100%;
  mask: linear-gradient(90deg, #000 0 40%, rgba(0, 0, 0, 0.3) 50%, #000 60% 100%) 0 0 / 250% 100%;
  animation: ui-aal-in 240ms var(--ui-aal-ease) both, ui-aal-sweep 560ms cubic-bezier(0.4, 0, 0.6, 1) 40ms both;
}

/* The file, tool or thread – a quiet gray chip */
.ui-aal__chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  max-width: 100%;
  height: 22px;
  margin-block: 1px;
  padding: 0 7px 0 6px;
  border-radius: 6px;
  background: var(--ui-aal-chip);
  color: var(--ui-aal-ink);
  font-size: 12.5px;
  text-decoration: none;
  vertical-align: top;
}
a.ui-aal__chip { cursor: pointer; transition: background-color 150ms ease; }
a.ui-aal__chip:hover { background: color-mix(in srgb, var(--ui-aal-chip), var(--ui-aal-strong) 5%); }
a.ui-aal__chip:focus-visible { outline: 2px solid var(--ui-aal-focus); outline-offset: 2px; }
.ui-aal__chip-icon { display: grid; flex: none; place-items: center; width: 13px; height: 13px; color: var(--ui-aal-text); }
.ui-aal__chip-icon > svg { width: 13px; height: 13px; }
.ui-aal__chip-label { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }

.ui-aal__badge { display: inline-block; max-width: 100%; height: 20px; margin-block: 2px; padding: 0 7px; overflow: hidden; border-radius: 6px; background: var(--ui-aal-green-bg); color: var(--ui-aal-green); font-size: 12px; font-weight: 500; line-height: 20px; white-space: nowrap; text-overflow: ellipsis; vertical-align: top; animation: ui-aal-in 200ms var(--ui-aal-ease) both; }
.ui-aal__badge[data-failed] { background: var(--ui-aal-red-bg); color: var(--ui-aal-red); }

/* A message or question: its words on a light gray sheet */
.ui-aal__quote { margin: 6px 0 2px; padding: 8px 12px; border-radius: 8px; background: var(--ui-aal-sheet); color: var(--ui-aal-ink); line-height: 20px; overflow-wrap: anywhere; animation: ui-aal-in 240ms var(--ui-aal-ease) 40ms both; }
.ui-aal__at { color: var(--ui-aal-mention); }

/* A question: Approve and Not now, then what you answered */
.ui-aal__actions { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; animation: ui-aal-in 240ms var(--ui-aal-ease) 70ms both; }
.ui-aal__btn { height: 26px; padding: 0 11px; border: 0; border-radius: 7px; background: var(--ui-aal-chip); color: var(--ui-aal-ink); font: inherit; font-size: 12.5px; font-weight: 500; cursor: pointer; transition: transform 120ms ease, opacity 150ms ease; }
.ui-aal__btn[data-primary] { background: var(--ui-aal-strong); color: var(--aui-surface, var(--ui-aal-card)); }
.ui-aal__btn:hover { opacity: 0.85; }
.ui-aal__btn:active { transform: scale(0.97); }
.ui-aal__btn:focus-visible { outline: 2px solid var(--ui-aal-focus); outline-offset: 2px; }
.ui-aal__answer { margin: 2px 0 0; color: var(--ui-aal-muted); font-size: 12px; line-height: 20px; animation: ui-aal-in 200ms var(--ui-aal-ease) both; }

/* The agent's mark: a 3×3 pixel pattern of its own – it twinkles while the agent writes */
.ui-aal__mark { display: grid; flex: none; grid-template-columns: repeat(3, 3px); grid-auto-rows: 3px; gap: 1.5px; place-content: center; width: 16px; height: 16px; }
.ui-aal__mark > i { border-radius: 0.5px; background: var(--ui-aal-agent); opacity: 0; }
.ui-aal__mark > i[data-on] { opacity: 1; }
.ui-aal__mark[data-full] > i { background: var(--ui-aal-ink); }
.ui-aal__mark[data-busy] > i[data-on] { animation: ui-aal-twinkle 1200ms ease-in-out infinite; }

@keyframes ui-aal-in { from { opacity: 0; filter: blur(4px); transform: translateY(4px); } }
@keyframes ui-aal-pop { from { opacity: 0; transform: scale(0.3); } }
@keyframes ui-aal-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes ui-aal-spark { from { stroke-dashoffset: var(--a); } to { stroke-dashoffset: var(--b); } }
@keyframes ui-aal-pulse { from { opacity: 0.35; transform: scale(1); } to { opacity: 0; transform: scale(2.6); } }
@keyframes ui-aal-sweep { from { -webkit-mask-position: 100% 0; mask-position: 100% 0; } to { -webkit-mask-position: 0 0; mask-position: 0 0; } }
@keyframes ui-aal-shine { from { background-position: 100% 0; } to { background-position: 0 0; } }
@keyframes ui-aal-twinkle { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }

/* Narrow: the task steps back, the time moves under the words */
@container ui-aal (max-width: 420px) {
  .ui-aal__head { padding-inline: 14px; }
  .ui-aal__scroll { padding-inline: 14px; }
  .ui-aal__task { display: none; }
  .ui-aal__entry { grid-template-columns: minmax(0, 1fr); }
  .ui-aal__time { line-height: 18px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-aal *, .ui-aal *::before, .ui-aal *::after { animation: none !important; transition: none !important; }
  .ui-aal__live { background: none; color: var(--ui-aal-muted); }
  .ui-aal__entry[data-status="running"] { -webkit-mask: none; mask: none; }
  .ui-aal__dot circle.ui-aal__pulse { display: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-aal {
  --ui-aal-card: #1c1c1f;
  --ui-aal-strong: var(--aui-ink, #ffffff);
  --ui-aal-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-aal-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-aal-muted: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-aal-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-aal-sheet: var(--aui-subtle, rgba(255, 255, 255, 0.05));
  --ui-aal-chip: var(--aui-subtle, rgba(255, 255, 255, 0.07));
  --ui-aal-link: var(--aui-blue, #0190fe);
  --ui-aal-dot: var(--aui-blue, #0190fe);
  --ui-aal-head: var(--aui-info, #4fb0fe);
  --ui-aal-agent: rgba(77, 141, 255, 0.85);
  --ui-aal-mention: var(--aui-info, #4fb0fe);
  --ui-aal-green: #4ade80;
  --ui-aal-green-bg: color-mix(in srgb, #4ade80 13%, transparent);
  --ui-aal-red: var(--aui-danger, #ff8a7a);
  --ui-aal-red-dot: var(--aui-red, #ff6b5f);
  --ui-aal-red-bg: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-aal-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-aal-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
}
/* ----- The classic style: a gray tray with the title, the log on a white card on it ----- */
.ui-aal {
  --ui-aal-strong: var(--aui-ink, #171717);
  --ui-aal-ink: var(--aui-ink, #171717);
  --ui-aal-text: var(--aui-muted, #6b6b6b);
  --ui-aal-muted: var(--aui-muted, #8a8a8a);
  --ui-aal-faint: var(--aui-placeholder, #b8b8b8);
  --ui-aal-edge: var(--aui-border, #ececec);
  --ui-aal-tray: var(--aui-subtle, #f0f0f0);
  --ui-aal-sheet: var(--aui-subtle, #f5f5f5);
  --ui-aal-link: #9fd2fe;
  --ui-aal-dot: #9fd2fe;
  --ui-aal-head: var(--aui-blue, #2f9bfe);
  --ui-aal-lift: 0 0 0 1px var(--ui-aal-edge), 0 1px 2px rgba(0, 0, 0, 0.04);
  padding: 4px;
  border-radius: var(--aui-radius-lg, 16px);
  background: var(--ui-aal-tray);
  box-shadow: none;
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 14px;
  letter-spacing: -0.006em;
}
.ui-aal__head { padding: 8px 10px 10px; }
.ui-aal__title { font-weight: 600; }
.ui-aal__sum { font-size: 12.5px; }
.ui-aal__scroll {
  padding: 14px 14px 12px;
  border-radius: calc(var(--aui-radius-lg, 16px) - 4px);
  background: var(--aui-surface, var(--ui-aal-card));
  box-shadow: var(--aui-shadow-card, var(--ui-aal-lift));
  -webkit-mask: none;
  mask: none;
}
.ui-aal__empty { border-radius: calc(var(--aui-radius-lg, 16px) - 4px); background: var(--aui-surface, var(--ui-aal-card)); box-shadow: var(--aui-shadow-card, var(--ui-aal-lift)); font-size: 13px; }
.ui-aal__name, .ui-aal__action[data-system] { font-weight: 600; }
.ui-aal__group { font-size: 12.5px; font-weight: 600; }
.ui-aal__time { font-size: 12.5px; }
.ui-aal__chip { height: 24px; margin-block: 0; padding: 0 8px 0 7px; border-radius: 8px; background: var(--aui-surface, var(--ui-aal-card)); box-shadow: var(--ui-aal-lift); font-size: 13px; }
a.ui-aal__chip:hover { background: var(--ui-aal-sheet); }
.ui-aal__badge { height: 22px; margin-block: 1px; padding: 0 9px; border-radius: 999px; font-size: 12.5px; font-weight: 600; line-height: 22px; }
.ui-aal__quote { padding: 9px 14px; border-radius: 12px; background: var(--ui-aal-sheet); box-shadow: inset 0 0 0 1px var(--ui-aal-edge); line-height: 21px; }
.ui-aal__btn { height: 28px; padding: 0 14px; border-radius: 999px; background: var(--aui-surface, var(--ui-aal-card)); box-shadow: var(--ui-aal-lift); font-size: 13px; font-weight: 600; }
.ui-aal__btn[data-primary] { box-shadow: none; }
.ui-aal__answer { font-size: 12.5px; }
:where(.dark, [data-theme="dark"]) .ui-aal {
  --ui-aal-card: var(--aui-surface, #232326);
  --ui-aal-strong: var(--aui-ink, #ededed);
  --ui-aal-ink: var(--aui-ink, #ededed);
  --ui-aal-text: var(--aui-muted, #a1a1a6);
  --ui-aal-muted: var(--aui-muted, #7c7c82);
  --ui-aal-faint: var(--aui-placeholder, #56565c);
  --ui-aal-edge: var(--aui-border, #2e2e32);
  --ui-aal-tray: var(--aui-subtle, #19191c);
  --ui-aal-sheet: var(--aui-subtle, #2a2a2e);
  --ui-aal-link: var(--aui-blue, #0a84ff);
  --ui-aal-dot: var(--aui-blue, #0a84ff);
  --ui-aal-head: var(--aui-info, #4fb0fe);
  --ui-aal-lift: 0 0 0 1px var(--ui-aal-edge), 0 1px 2px rgba(0, 0, 0, 0.3);
}
`,k=()=>(0,r.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`currentColor`,"aria-hidden":`true`,style:{color:`var(--ui-aalc-strong, var(--ui-aal-strong, #000))`},children:(0,r.jsx)(`path`,{d:`M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z`})}),A=()=>(0,r.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`currentColor`,"aria-hidden":`true`,style:{color:`var(--ui-aalc-strong, var(--ui-aal-strong, #181717))`},children:(0,r.jsx)(`path`,{d:`M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12`})}),j=()=>(0,r.jsxs)(`svg`,{viewBox:`0 0 49.883 49.877`,fill:`none`,"aria-hidden":`true`,children:[(0,r.jsxs)(`g`,{transform:`translate(0 0)`,children:[(0,r.jsx)(`path`,{d:`M18.3549 10.4784C15.4713 10.4784 13.1157 8.12279 13.1157 5.2392C13.1157 2.35561 15.4713 0 18.3549 0C21.2385 0 23.5941 2.35561 23.5941 5.2392V10.4784H18.3549Z`,fill:`#36C5F0`}),(0,r.jsx)(`path`,{d:`M18.3575 13.12C21.2411 13.12 23.5967 15.4756 23.5967 18.3592C23.5967 21.2428 21.2411 23.5984 18.3575 23.5984H5.2392C2.35561 23.5984 0 21.2428 0 18.3592C0 15.4756 2.35561 13.12 5.2392 13.12H18.3575Z`,fill:`#36C5F0`})]}),(0,r.jsxs)(`g`,{transform:`translate(26.28 0)`,children:[(0,r.jsx)(`path`,{d:`M13.1244 18.3592C13.1244 15.4756 15.48 13.12 18.3636 13.12C21.2472 13.12 23.6028 15.4756 23.6028 18.3592C23.6028 21.2428 21.2472 23.5984 18.3636 23.5984H13.1244V18.3592Z`,fill:`#2EB67D`}),(0,r.jsx)(`path`,{d:`M10.4785 18.3575C10.4785 21.2411 8.12286 23.5967 5.23927 23.5967C2.35568 23.5967 7.4362e-05 21.2411 7.4362e-05 18.3575V5.2392C7.4362e-05 2.35561 2.35568 0 5.23927 0C8.12286 0 10.4785 2.35561 10.4785 5.2392V18.3575Z`,fill:`#2EB67D`})]}),(0,r.jsxs)(`g`,{transform:`translate(0 26.28)`,children:[(0,r.jsx)(`path`,{d:`M10.4784 5.2392C10.4784 8.12279 8.12279 10.4784 5.2392 10.4784C2.35561 10.4784 0 8.12279 0 5.2392C0 2.35561 2.35561 0 5.2392 0H10.4784V5.2392Z`,fill:`#E01E5A`}),(0,r.jsx)(`path`,{d:`M13.1157 5.2392C13.1157 2.35561 15.4713 0 18.3549 0C21.2385 0 23.5941 2.35561 23.5941 5.2392V18.3575C23.5941 21.2411 21.2385 23.5967 18.3549 23.5967C15.4713 23.5967 13.1157 21.2411 13.1157 18.3575V5.2392Z`,fill:`#E01E5A`})]}),(0,r.jsxs)(`g`,{transform:`translate(26.28 26.28)`,children:[(0,r.jsx)(`path`,{d:`M5.23927 13.1157C8.12286 13.1157 10.4785 15.4713 10.4785 18.3549C10.4785 21.2385 8.12286 23.5941 5.23927 23.5941C2.35568 23.5941 7.4362e-05 21.2385 7.4362e-05 18.3549V13.1157H5.23927Z`,fill:`#ECB22E`}),(0,r.jsx)(`path`,{d:`M5.23927 10.4784C2.35568 10.4784 7.4362e-05 8.12279 7.4362e-05 5.2392C7.4362e-05 2.35561 2.35568 0 5.23927 0H18.3576C21.2412 0 23.5968 2.35561 23.5968 5.2392C23.5968 8.12279 21.2412 10.4784 18.3576 10.4784H5.23927Z`,fill:`#ECB22E`})]})]}),M=()=>(0,r.jsxs)(`svg`,{viewBox:`0 0 38 57`,"aria-hidden":`true`,children:[(0,r.jsx)(`path`,{d:`M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0Z`,fill:`#1ABCFE`}),(0,r.jsx)(`path`,{d:`M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0Z`,fill:`#0ACF83`}),(0,r.jsx)(`path`,{d:`M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z`,fill:`#FF7262`}),(0,r.jsx)(`path`,{d:`M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z`,fill:`#F24E1E`}),(0,r.jsx)(`path`,{d:`M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z`,fill:`#A259FF`})]}),N=()=>(0,r.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,r.jsx)(`rect`,{width:`24`,height:`24`,rx:`6`,fill:`#635BFF`}),(0,r.jsx)(`path`,{fill:`#fff`,transform:`translate(5 5) scale(0.5833)`,d:`M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.594-7.305h.003z`})]}),P=()=>(0,r.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,r.jsx)(`path`,{d:`M14 2.5H8a3 3 0 0 0-3 3v13a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-11l-5-5Z`}),(0,r.jsx)(`path`,{d:`M14 2.5v3a2 2 0 0 0 2 2h3`})]}),F=[{id:`builder`,name:`Builder`},{id:`checkout`,name:`Checkout agent`,color:`#8b5cf6`},{id:`copy`,name:`Copy agent`,color:`#e5488e`}],I=e=>{let t=new Date;return t.setHours(9,12+e,0,0),t},L=[{id:`a`,group:`Plan`,kind:`read`,agent:`builder`,action:`read the brief in`,chip:{label:`#pricing-launch`,icon:(0,r.jsx)(j,{}),href:`#`},at:I(0)},{id:`b`,group:`Plan`,kind:`tool`,agent:`builder`,action:`pulled the frames from`,chip:{label:`Pricing / Desktop`,icon:(0,r.jsx)(M,{}),href:`#`},at:I(1)},{id:`c`,group:`Plan`,kind:`tool`,agent:`builder`,action:`handed checkout and copy to two sub-agents`,at:I(2)},{id:`d`,group:`Build`,thread:`checkout`,kind:`tool`,agent:`checkout`,action:`set up the plans in`,chip:{label:`Pro · Team`,icon:(0,r.jsx)(N,{})},at:I(3),work:!0},{id:`e`,group:`Build`,thread:`copy`,kind:`edit`,agent:`copy`,action:`drafted the plan copy in`,chip:{label:`Pricing copy`,icon:(0,r.jsx)(k,{}),href:`#`},at:I(3),work:!0},{id:`f`,group:`Build`,kind:`edit`,agent:`builder`,action:`created`,chip:{label:`PricingTable.tsx`,icon:(0,r.jsx)(P,{})},after:`+184`,at:I(5),work:!0},{id:`g`,group:`Build`,thread:`checkout`,kind:`edit`,agent:`checkout`,action:`added Stripe checkout to`,chip:{label:`checkout.ts`,icon:(0,r.jsx)(P,{})},after:`+62\xA0−8`,at:I(6),work:!0},{id:`h`,group:`Build`,thread:`copy`,kind:`message`,agent:`copy`,action:`left a note`,quote:`Kept the annual toggle – @maya asked for it last week – and put the savings right next to it.`,at:I(7)},{id:`i`,group:`Build`,kind:`tool`,agent:`builder`,action:`merged both into`,merges:[`checkout`,`copy`],chip:{label:`PR #482`,icon:(0,r.jsx)(A,{}),href:`#`},at:I(8)},{id:`j`,group:`Test`,kind:`test`,agent:`builder`,action:`ran the tests`,at:I(9),work:!0,result:{badge:`4 of 12 failed`,status:`failed`}},{id:`k`,group:`Test`,kind:`edit`,agent:`builder`,action:`fixed the currency format in`,chip:{label:`format.ts`,icon:(0,r.jsx)(P,{})},after:`+6\xA0−2`,at:I(10),work:!0},{id:`l`,group:`Test`,kind:`test`,agent:`builder`,action:`ran the tests again`,at:I(11),work:!0,result:{badge:`12 of 12 passed`}},{id:`m`,group:`Ship`,kind:`ask`,agent:`builder`,action:`wants to deploy`,chip:{label:`pricing-v2`,icon:(0,r.jsx)(A,{})},quote:`All 12 tests pass and the PR is merged. Deploy to production now?`,at:I(12)},{id:`n`,group:`Ship`,kind:`done`,action:`Deployed`,chip:{label:`pricing-v2`,icon:(0,r.jsx)(A,{})},after:`to production`,at:I(13)}],R=4,z=700,B=4,V=({work:e,result:t,...n})=>n;function H(){let[e,t]=(0,n.useState)(()=>L.slice(0,R).map(V)),[i,a]=(0,n.useState)(0),o=(0,n.useRef)(0);return(0,n.useEffect)(()=>{let e=setInterval(()=>{t(e=>{let t=e[e.length-1],n=L.find(e=>e.id===t?.id);if(t?.status===`running`)return e.map(e=>e===t?{...e,status:`done`,...n?.result}:e);if(t?.kind===`ask`&&!t.answer)return++o.current<B?e:(o.current=0,e.map(e=>e===t?{...e,answer:`approved`}:e));let r=L[e.length];return r?[...e,{...V(r),status:r.work?`running`:void 0}]:++o.current<3?e:(o.current=0,a(e=>e+1),L.slice(0,R).map(V))})},z);return()=>clearInterval(e)},[]),(0,r.jsx)(`div`,{className:`aal-demo`,children:(0,r.jsx)(D,{entries:e,agents:F,task:`Ship the pricing page`,onAnswer:(e,n)=>{o.current=0,t(t=>t.map(t=>t.id===e.id?{...t,answer:n}:t))}},i)})}export{H as default};
export { D as __InnerComponent };

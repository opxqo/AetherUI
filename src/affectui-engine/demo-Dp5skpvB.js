import{t as e}from"./react-BkAXpnfr.js";import{t}from"./jsx-runtime-CTsRTJUX.js";/* empty css             */var n=e(),r=t();function i({name:e,src:t,size:i=32,shape:a,status:l,kind:u=`person`,seed:d,color:f,working:p,className:m,style:g,...b}){let[x,S]=(0,n.useState)(null),[C,w]=(0,n.useState)(null),T=u===`agent`,E=o.includes(i)?i:32,D=a===`circle`||a===`square`?a:T?`square`:`circle`,O=(d??e??``).trim(),k=!!t&&x!==t,A=k&&C===t,j=e?.trim(),M=b[`aria-label`]??(j?l&&s[l]?`${j}, ${s[l]}`:j:void 0);return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(`style`,{href:`ui-avatar`,precedence:`default`,children:y}),(0,r.jsxs)(`span`,{className:[`ui-avt`,m].filter(Boolean).join(` `),"data-size":E,"data-shape":D,"data-kind":T?`agent`:`person`,"data-hue":T||!O?void 0:c(O),"data-ready":A?``:void 0,"data-working":T&&p?``:void 0,role:M?`img`:void 0,"aria-label":M,"aria-hidden":!M||void 0,style:T&&f?{"--ui-avt-mark":f,...g}:g,...b,children:[(0,r.jsxs)(`span`,{className:`ui-avt__face`,children:[T?(0,r.jsx)(v,{cells:_(O||`agent`)}):(0,r.jsx)(h,{name:e??``}),k&&(0,r.jsx)(`img`,{className:`ui-avt__img`,src:t,alt:``,loading:`lazy`,decoding:`async`,draggable:!1,onLoad:()=>w(t),onError:()=>S(t),ref:e=>{e?.complete&&e.naturalWidth>0&&w(t)}})]}),l&&s[l]&&(0,r.jsx)(`span`,{className:`ui-avt__status`,"data-status":l,"aria-hidden":`true`})]})]})}function a({max:e=4,size:t=32,total:a,className:s,children:c,...l}){let u=n.Children.toArray(c).filter(n.isValidElement),d=o.includes(t)?t:32,f=Math.max(1,Math.floor(Number.isFinite(e)?e:4)),p=Math.max(u.length,Math.floor(Number.isFinite(a)?a:0)),m=u.slice(0,f),h=p-m.length,g=m[m.length-1]?.props.shape??(m[m.length-1]?.props.kind===`agent`?`square`:`circle`);return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(`style`,{href:`ui-avatar`,precedence:`default`,children:y}),(0,r.jsxs)(`div`,{role:`group`,className:[`ui-avt__group`,s].filter(Boolean).join(` `),"data-size":d,...l,children:[m.map(e=>e.type===i?(0,n.cloneElement)(e,{size:d}):e),h>0&&(0,r.jsx)(`span`,{className:`ui-avt__more`,"data-shape":g,role:`img`,"aria-label":`${new Intl.NumberFormat().format(h)} more`,children:h>99?`99+`:`+${h}`})]})]})}var o=[20,24,32,40],s={online:`online`,away:`away`,busy:`busy`},c=e=>{let t=7;for(let n of e)t=t*31+n.codePointAt(0)>>>0;return String(t%8)},l,u=e=>{if(l===void 0){let e=Intl.Segmenter;l=e?new e(void 0,{granularity:`grapheme`}):null}return l?Array.from(l.segment(e),e=>e.segment):Array.from(e)},d=/[\p{L}\p{N}]/u,f=/\p{Extended_Pictographic}|\p{Regional_Indicator}/u,p=/^(jr|sr|ii|iii|iv|vi|phd|md|esq)\.?$/i;function m(e){let t=e.trim().split(/\s+/).filter(Boolean);if(!t.length)return``;let n=u(t[0])[0];if(n&&f.test(n)&&!d.test(n))return n;let r=t.filter((e,t,n)=>!(t>0&&t===n.length-1&&p.test(e))).map(e=>u(e).find(e=>d.test(e))).filter(e=>!!e);return r.length?(r.length>1?r[0]+r[r.length-1]:r[0]).toLocaleUpperCase():n??``}function h({name:e}){let t=m(e);return(0,r.jsx)(`span`,{className:`ui-avt__initials`,dir:`auto`,"aria-hidden":`true`,children:t||(0,r.jsxs)(`svg`,{className:`ui-avt__anon`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.8,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,r.jsx)(`path`,{d:`M20 21C19.713 17.269 16.729 14.315 12.995 14.066L12 14C11.645 14.01 11.313 14.023 11.001 14.038C7.3 14.219 4.284 17.306 4 21`}),(0,r.jsx)(`circle`,{cx:`12`,cy:`7`,r:`4`})]})})}var g=[0,120,240,120,240,360,240,360,480],_=e=>{let t=0;for(let n of e)t=t*31+n.charCodeAt(0)>>>0;for(let e=0;e<64;e++){let n=t>>e%26&63,r=[0,1,2].flatMap(e=>{let t=n>>e*2&1;return[t,n>>e*2+1&1,t]});if(r.filter(Boolean).length>=5)return r;t=t*1103515245+12345>>>0}return[1,0,1,0,1,0,1,0,1]};function v({cells:e}){return(0,r.jsx)(`span`,{className:`ui-avt__mark`,"aria-hidden":`true`,children:e.map((e,t)=>(0,r.jsx)(`i`,{"data-on":e?``:void 0,style:{animationDelay:`${g[t]}ms`}},t))})}var y=`
/* Colors as variables – override them on .ui-avt or .ui-avt__group (see Theming in the docs) */
.ui-avt,
.ui-avt__group {
  --ui-avt-ink: var(--aui-ink, #171717);
  --ui-avt-text: #616161;
  --ui-avt-fill: var(--aui-subtle, #f0f0f0);
  --ui-avt-tile: var(--aui-surface, #ffffff);
  --ui-avt-edge: rgba(0, 0, 0, 0.1);
  --ui-avt-tile-low: #f7f7f8;
  /* The ring that cuts each avatar out of the one before – set it to the background the group sits on */
  --ui-avt-ring: var(--aui-surface, #ffffff);
  --ui-avt-mark: rgba(0, 96, 226, 0.78);
  --ui-avt-online: var(--aui-green, #5fc88a);
  --ui-avt-away: var(--aui-amber, #e8b000);
  --ui-avt-busy: var(--aui-red, #f04438);
  /* The soft colors behind initials: lightness and saturation of the tint and of the letters */
  --ui-avt-bg-l: 92%;
  --ui-avt-bg-s: 70%;
  --ui-avt-fg-l: 36%;
  --ui-avt-fg-s: 48%;

  --s: 32px;
  --fs: 12px;
  --dot: 9px;
  --sq: 4px;
  --gap: 2px;
}
.ui-avt[data-size="20"], .ui-avt__group[data-size="20"] { --s: 20px; --fs: 8.5px; --dot: 6px; --sq: 3px; --gap: 1px; }
.ui-avt[data-size="24"], .ui-avt__group[data-size="24"] { --s: 24px; --fs: 10px; --dot: 7px; --sq: 3px; --gap: 1.5px; }
.ui-avt[data-size="40"], .ui-avt__group[data-size="40"] { --s: 40px; --fs: 14px; --dot: 10px; --sq: 5px; --gap: 2.5px; }

.ui-avt {
  position: relative;
  display: inline-grid;
  flex: none;
  box-sizing: border-box;
  width: var(--s);
  height: var(--s);
  vertical-align: middle;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  -webkit-font-smoothing: antialiased;
  user-select: none;
}
.ui-avt__face {
  position: relative;
  display: grid;
  place-items: center;
  overflow: hidden;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: var(--ui-avt-fill);
  color: var(--ui-avt-text);
}
/* Rounded squares keep the same curve at every size: 30% of the side */
.ui-avt[data-shape="square"] .ui-avt__face { border-radius: calc(var(--s) * 0.3); }

/* Initials sit on a soft color of their own, picked from the name */
.ui-avt[data-hue] .ui-avt__face {
  background: hsl(var(--h) var(--ui-avt-bg-s) var(--ui-avt-bg-l));
  color: hsl(var(--h) var(--ui-avt-fg-s) var(--ui-avt-fg-l));
}
.ui-avt[data-hue="0"] { --h: 214; }
.ui-avt[data-hue="1"] { --h: 152; }
.ui-avt[data-hue="2"] { --h: 40; }
.ui-avt[data-hue="3"] { --h: 22; }
.ui-avt[data-hue="4"] { --h: 330; }
.ui-avt[data-hue="5"] { --h: 268; }
.ui-avt[data-hue="6"] { --h: 174; }
.ui-avt[data-hue="7"] { --h: 196; }

.ui-avt__initials {
  grid-area: 1 / 1;
  font-size: var(--fs);
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0;
  white-space: nowrap;
}
.ui-avt__anon {
  display: block;
  width: calc(var(--s) * 0.55);
  height: calc(var(--s) * 0.55);
}

/* The picture covers the initials once it has loaded – they show while it loads and when it fails */
.ui-avt__img {
  grid-area: 1 / 1;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 180ms ease;
}
.ui-avt[data-ready] .ui-avt__img { opacity: 1; }
.ui-avt[data-ready] .ui-avt__initials { visibility: hidden; }

/* A hairline on top of pictures and agent tiles, so white edges don't melt into a white page */
.ui-avt[data-ready] .ui-avt__face::after,
.ui-avt[data-kind="agent"] .ui-avt__face::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: inset 0 0 0 1px var(--ui-avt-edge);
  pointer-events: none;
}

/* Agent: its own pixel mark on a white tile with a soft lift */
.ui-avt[data-kind="agent"] .ui-avt__face { background: linear-gradient(var(--ui-avt-tile), var(--ui-avt-tile-low)); }
.ui-avt__mark {
  grid-area: 1 / 1;
  display: grid;
  grid-template-columns: repeat(3, var(--sq));
  grid-auto-rows: var(--sq);
  gap: var(--gap);
}
.ui-avt__mark i {
  border-radius: calc(var(--sq) / 4);
  background: var(--ui-avt-mark);
  opacity: 0;
  transition: opacity 240ms ease;
}
.ui-avt__mark i[data-on] { opacity: 1; }
/* Working: every square twinkles, in a diagonal wave */
.ui-avt[data-working] .ui-avt__mark i { animation: ui-avt-pixel 1.2s ease-in-out infinite both; }
.ui-avt[data-working] .ui-avt__mark i:not([data-on]) { opacity: 0.16; }
@keyframes ui-avt-pixel {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.2; }
}

/* Status: a dot on the corner, cut out of the avatar by a ring in the background color */
.ui-avt__status {
  position: absolute;
  inset-inline-end: 0;
  bottom: 0;
  width: var(--dot);
  height: var(--dot);
  border-radius: 50%;
  background: var(--ui-avt-online);
  box-shadow: 0 0 0 1.5px var(--ui-avt-ring);
}
.ui-avt[data-shape="square"] .ui-avt__status { inset-inline-end: -2px; bottom: -2px; }
.ui-avt__status[data-status="away"] { background: var(--ui-avt-away); }
.ui-avt__status[data-status="busy"] { background: var(--ui-avt-busy); }

/* Group: each one overlaps the one before by a quarter, a ring in the background color between them */
.ui-avt__group {
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
  isolation: isolate;
}
.ui-avt__group > .ui-avt .ui-avt__face { box-shadow: 0 0 0 2px var(--ui-avt-ring); }
.ui-avt__group > :is(.ui-avt, .ui-avt__more) + :is(.ui-avt, .ui-avt__more) { margin-inline-start: calc(var(--s) / -4); }
.ui-avt__more {
  display: inline-grid;
  place-items: center;
  box-sizing: border-box;
  min-width: var(--s);
  height: var(--s);
  padding: 0 4px;
  border-radius: 999px;
  /* The gray tint laid over the ring color, so the face behind it doesn't show through */
  background: linear-gradient(var(--ui-avt-fill), var(--ui-avt-fill)), var(--ui-avt-ring);
  box-shadow: 0 0 0 2px var(--ui-avt-ring);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--fs);
  font-weight: 600;
  line-height: 1;
  color: var(--ui-avt-text);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
}
.ui-avt__more[data-shape="square"] { border-radius: calc(var(--s) * 0.3); }

@media (prefers-reduced-motion: reduce) {
  .ui-avt__img { transition: none; }
  .ui-avt__mark i { transition: none; }
  .ui-avt[data-working] .ui-avt__mark i { animation: none; }
  .ui-avt[data-working] .ui-avt__mark i:not([data-on]) { opacity: 0; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) :is(.ui-avt, .ui-avt__group) {
  --ui-avt-ink: var(--aui-ink, #ededed);
  --ui-avt-text: #a1a1a6;
  --ui-avt-fill: var(--aui-subtle, #26262a);
  --ui-avt-tile: var(--aui-surface, #222226);
  --ui-avt-tile-low: #1b1b1e;
  --ui-avt-edge: rgba(255, 255, 255, 0.1);
  --ui-avt-ring: var(--aui-surface, #19191b);
  --ui-avt-mark: rgba(77, 141, 255, 0.85);
  --ui-avt-online: var(--aui-green, #7dcf9f);
  --ui-avt-away: var(--aui-amber, #e6c24d);
  --ui-avt-busy: var(--aui-red, #ff6b5f);
  --ui-avt-bg-l: 24%;
  --ui-avt-bg-s: 28%;
  --ui-avt-fg-l: 80%;
  --ui-avt-fg-s: 60%;
}
`,b=[{name:`Mara Lindqvist`,src:`/avatars/mara.jpg`,status:`online`,meta:`Design lead`},{name:`Jonas Weber`,src:`/avatars/jonas.jpg`,status:`away`,meta:`Reviewing PR #482`},{name:`Priya Raman`,status:`busy`,meta:`In a call until 15:30`},{name:`Christopher Montgomery III`,meta:`Joined yesterday`}];function x(){return(0,r.jsx)(`div`,{className:`avt-demo avt-demo--classic`,children:(0,r.jsxs)(`div`,{className:`avt-demo__card`,children:[(0,r.jsxs)(`div`,{className:`avt-demo__head`,children:[(0,r.jsx)(`span`,{className:`avt-demo__title`,children:`Release 4.2`}),(0,r.jsxs)(a,{size:24,max:4,total:9,"aria-label":`9 people on this release`,children:[(0,r.jsx)(i,{name:`Mara Lindqvist`,src:`/avatars/mara.jpg`}),(0,r.jsx)(i,{name:`Triage agent`,kind:`agent`,seed:`triage`}),(0,r.jsx)(i,{name:`Jonas Weber`,src:`/avatars/jonas.jpg`}),(0,r.jsx)(i,{name:`Priya Raman`}),(0,r.jsx)(i,{name:`Sofia Costa`,src:`/avatars/sofia.jpg`})]})]}),(0,r.jsxs)(`ul`,{className:`avt-demo__list`,children:[b.map(e=>(0,r.jsxs)(`li`,{className:`avt-demo__row`,children:[(0,r.jsx)(i,{name:e.name,src:`src`in e?e.src:void 0,status:`status`in e?e.status:void 0,"aria-hidden":!0}),(0,r.jsxs)(`span`,{className:`avt-demo__text`,children:[(0,r.jsx)(`span`,{className:`avt-demo__name`,children:e.name}),(0,r.jsx)(`span`,{className:`avt-demo__meta`,children:e.meta})]})]},e.name)),(0,r.jsxs)(`li`,{className:`avt-demo__row`,children:[(0,r.jsx)(i,{name:`Triage agent`,kind:`agent`,seed:`triage`,working:!0,"aria-hidden":!0}),(0,r.jsxs)(`span`,{className:`avt-demo__text`,children:[(0,r.jsx)(`span`,{className:`avt-demo__name`,children:`Triage agent`}),(0,r.jsx)(`span`,{className:`avt-demo__meta`,children:`Writing the summary for 14 tickets`})]})]}),(0,r.jsxs)(`li`,{className:`avt-demo__row`,children:[(0,r.jsx)(i,{name:`Northwind`,shape:`square`,"aria-hidden":!0}),(0,r.jsxs)(`span`,{className:`avt-demo__text`,children:[(0,r.jsx)(`span`,{className:`avt-demo__name`,children:`Northwind`}),(0,r.jsx)(`span`,{className:`avt-demo__meta`,children:`Workspace · 24 members`})]})]})]})]})})}export{x as default};
export { i as __InnerComponent };

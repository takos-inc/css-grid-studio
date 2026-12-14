(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))r(n);new MutationObserver(n=>{for(const l of n)if(l.type==="childList")for(const p of l.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&r(p)}).observe(document,{childList:!0,subtree:!0});function a(n){const l={};return n.integrity&&(l.integrity=n.integrity),n.referrerPolicy&&(l.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?l.credentials="include":n.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(n){if(n.ep)return;n.ep=!0;const l=a(n);fetch(n.href,l)}})();const x=["#0ea5e9","#8b5cf6","#10b981","#f59e0b","#ec4899","#14b8a6","#f97316","#6366f1"],G={bento:{label:"Bento Dashboard",state:{cols:["1fr","1fr","1fr","1fr"],rows:["80px","1fr","1fr","1fr"],colGap:14,rowGap:14,areas:[{id:"a1",name:"header",rowStart:1,colStart:1,rowEnd:2,colEnd:5,color:"#0ea5e9"},{id:"a2",name:"hero-kpi",rowStart:2,colStart:1,rowEnd:4,colEnd:3,color:"#8b5cf6"},{id:"a3",name:"activity",rowStart:2,colStart:3,rowEnd:3,colEnd:5,color:"#10b981"},{id:"a4",name:"metrics",rowStart:3,colStart:3,rowEnd:4,colEnd:4,color:"#f59e0b"},{id:"a5",name:"alerts",rowStart:3,colStart:4,rowEnd:4,colEnd:5,color:"#ec4899"},{id:"a6",name:"timeline",rowStart:4,colStart:1,rowEnd:5,colEnd:5,color:"#14b8a6"}]}},holygrail:{label:"Holy Grail",state:{cols:["220px","1fr","220px"],rows:["72px","1fr","64px"],colGap:12,rowGap:12,areas:[{id:"h1",name:"header",rowStart:1,colStart:1,rowEnd:2,colEnd:4,color:"#0ea5e9"},{id:"h2",name:"sidebar",rowStart:2,colStart:1,rowEnd:3,colEnd:2,color:"#8b5cf6"},{id:"h3",name:"main",rowStart:2,colStart:2,rowEnd:3,colEnd:3,color:"#10b981"},{id:"h4",name:"aside",rowStart:2,colStart:3,rowEnd:3,colEnd:4,color:"#f59e0b"},{id:"h5",name:"footer",rowStart:3,colStart:1,rowEnd:4,colEnd:4,color:"#6366f1"}]}},magazine:{label:"Editorial Magazine",state:{cols:["1fr","1fr","1fr","1fr","1fr"],rows:["1fr","1fr","1fr","1fr"],colGap:16,rowGap:16,areas:[{id:"m1",name:"feature",rowStart:1,colStart:1,rowEnd:3,colEnd:4,color:"#ec4899"},{id:"m2",name:"spotlight",rowStart:1,colStart:4,rowEnd:2,colEnd:6,color:"#0ea5e9"},{id:"m3",name:"quote",rowStart:2,colStart:4,rowEnd:4,colEnd:6,color:"#f59e0b"},{id:"m4",name:"story-1",rowStart:3,colStart:1,rowEnd:5,colEnd:3,color:"#10b981"},{id:"m5",name:"story-2",rowStart:3,colStart:3,rowEnd:5,colEnd:4,color:"#8b5cf6"},{id:"m6",name:"promo",rowStart:4,colStart:4,rowEnd:5,colEnd:6,color:"#14b8a6"}]}},saas:{label:"SaaS Workspace",state:{cols:["68px","240px","1fr","280px"],rows:["56px","1fr"],colGap:10,rowGap:10,areas:[{id:"s1",name:"rail",rowStart:1,colStart:1,rowEnd:3,colEnd:2,color:"#6366f1"},{id:"s2",name:"topbar",rowStart:1,colStart:2,rowEnd:2,colEnd:5,color:"#0ea5e9"},{id:"s3",name:"nav-tree",rowStart:2,colStart:2,rowEnd:3,colEnd:3,color:"#8b5cf6"},{id:"s4",name:"canvas",rowStart:2,colStart:3,rowEnd:3,colEnd:4,color:"#10b981"},{id:"s5",name:"inspector",rowStart:2,colStart:4,rowEnd:3,colEnd:5,color:"#f97316"}]}},blank:{label:"Blank 5x5 Grid",state:{cols:["1fr","1fr","1fr","1fr","1fr"],rows:["1fr","1fr","1fr","1fr","1fr"],colGap:12,rowGap:12,areas:[]}}};function M(t){return t.length===0?"none":t.every(a=>a===t[0])&&t.length>1?`repeat(${t.length}, ${t[0]})`:t.join(" ")}function N(t,e){return t.toLowerCase().replace(/[^a-z0-9_-]+/g,"-").replace(/^-+|-+$/g,"")||e}function A(t){const e=[".grid-container {","  display: grid;",`  grid-template-columns: ${M(t.cols)};`,`  grid-template-rows: ${M(t.rows)};`,`  column-gap: ${t.colGap}px;`,`  row-gap: ${t.rowGap}px;`,"}"];return t.areas.forEach((a,r)=>{const n=N(a.name,`item-${r+1}`);e.push(""),e.push(`.${n} {`),e.push(`  grid-area: ${a.rowStart} / ${a.colStart} / ${a.rowEnd} / ${a.colEnd};`),e.push("}")}),e.join(`
`)}function E(t,e){return t===0?`${e}-0`:t%4===0&&t<=64?`${e}-${t/4}`:`${e}-[${t}px]`}function U(t){const e=t.cols.every(c=>c==="1fr"),a=t.rows.every(c=>c==="1fr"),r=e?`grid-cols-${t.cols.length}`:`grid-cols-[${t.cols.map(c=>c.replace(/\s+/g,"_")).join("_")}]`,n=a?`grid-rows-${t.rows.length}`:`grid-rows-[${t.rows.map(c=>c.replace(/\s+/g,"_")).join("_")}]`,l=t.colGap===t.rowGap?E(t.colGap,"gap"):`${E(t.colGap,"gap-x")} ${E(t.rowGap,"gap-y")}`,p=`grid ${r} ${n} ${l}`,v=t.areas.map(c=>{const P=c.colEnd-c.colStart,_=c.rowEnd-c.rowStart;return`  <div class="${[`col-start-${c.colStart}`,`col-span-${P}`,`row-start-${c.rowStart}`,`row-span-${_}`].join(" ")}">${c.name}</div>`});return v.length===0&&v.push("  <!-- Drag on the canvas to define named areas -->"),`<div class="${p}">
${v.join(`
`)}
</div>`}function H(t){const e=A(t),a=t.areas.map((r,n)=>`    <div class="${N(r.name,`item-${n+1}`)}">${r.name}</div>`).join(`
`);return`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>CSS Grid Layout</title>
  <style>
${e.split(`
`).map(r=>`    ${r}`).join(`
`)}
    .grid-container > div {
      padding: 16px;
      border-radius: 8px;
      background: #1e293b;
      color: #f8fafc;
      font-family: system-ui, sans-serif;
    }
  </style>
</head>
<body>
  <div class="grid-container">
${a||"    <div>Grid item</div>"}
  </div>
</body>
</html>`}let o=structuredClone(G.bento.state),f="css",s=null,i=null,F=10;const K=document.getElementById("app");K.innerHTML=`
  <div class="app-shell">
    <header class="topbar">
      <div class="brand">
        <img src="/favicon.svg" alt="CSS Grid Studio" />
        <span>CSS Grid Studio</span>
        <span class="brand-sub">Visual CSS &amp; Tailwind Grid Generator</span>
      </div>
      <div class="topbar-actions">
        <select id="preset-select" aria-label="Layout preset">
          ${Object.entries(G).map(([t,e])=>`<option value="${t}">${e.label}</option>`).join("")}
        </select>
        <button id="btn-clear-areas" type="button" class="danger">Clear Areas</button>
        <button id="btn-download-html" type="button" class="primary">Download HTML</button>
      </div>
    </header>

    <div class="main-layout">
      <aside class="sidebar">
        <div>
          <h2 class="section-title">Grid Dimensions</h2>
          <div class="control-grid">
            <div class="field">
              <label for="inp-cols">Columns</label>
              <input id="inp-cols" type="number" min="1" max="12" value="${o.cols.length}" />
            </div>
            <div class="field">
              <label for="inp-rows">Rows</label>
              <input id="inp-rows" type="number" min="1" max="12" value="${o.rows.length}" />
            </div>
            <div class="field">
              <label for="inp-col-gap">Column Gap (px)</label>
              <input id="inp-col-gap" type="number" min="0" max="64" value="${o.colGap}" />
            </div>
            <div class="field">
              <label for="inp-row-gap">Row Gap (px)</label>
              <input id="inp-row-gap" type="number" min="0" max="64" value="${o.rowGap}" />
            </div>
          </div>
        </div>

        <div>
          <h2 class="section-title">Column Tracks</h2>
          <div id="col-tracks" class="track-list"></div>
        </div>

        <div>
          <h2 class="section-title">Row Tracks</h2>
          <div id="row-tracks" class="track-list"></div>
        </div>

        <div>
          <h2 class="section-title">Named Areas (<span id="area-count">0</span>)</h2>
          <div id="area-list" class="area-list"></div>
        </div>
      </aside>

      <main class="stage-wrap">
        <div class="stage-hint">
          <span>Click and drag across cells to draw a new grid area</span>
          <span id="stage-summary"></span>
        </div>
        <div class="stage-container">
          <div class="grid-layer">
            <div id="grid-cells" class="grid-cells"></div>
            <div id="grid-areas" class="grid-areas"></div>
          </div>
        </div>
      </main>

      <section class="code-panel">
        <div class="code-tabs">
          <button type="button" class="code-tab active" data-tab="css" data-testid="tab-css">CSS Grid</button>
          <button type="button" class="code-tab" data-tab="tailwind" data-testid="tab-tailwind">Tailwind CSS</button>
          <button type="button" class="code-tab" data-tab="html" data-testid="tab-html">HTML</button>
        </div>
        <pre id="code-output" class="code-output" data-testid="code-output"></pre>
        <div class="code-footer">
          <button id="btn-copy-code" type="button" class="primary">Copy Code</button>
        </div>
      </section>
    </div>
  </div>
  <div id="toast" class="toast" role="status" aria-live="polite"></div>
`;const y=document.getElementById("inp-cols"),$=document.getElementById("inp-rows"),C=document.getElementById("inp-col-gap"),L=document.getElementById("inp-row-gap"),T=document.getElementById("col-tracks"),k=document.getElementById("row-tracks"),h=document.getElementById("area-list"),V=document.getElementById("area-count"),g=document.getElementById("grid-cells"),b=document.getElementById("grid-areas"),W=document.getElementById("code-output"),J=document.getElementById("stage-summary"),B=document.getElementById("preset-select"),S=document.getElementById("toast");let I;function m(t){S.textContent=t,S.classList.add("visible"),window.clearTimeout(I),I=window.setTimeout(()=>S.classList.remove("visible"),1800)}function j(){const t=o.rows.length+1,e=o.cols.length+1;o.areas=o.areas.map(a=>({...a,rowStart:Math.min(a.rowStart,t-1),colStart:Math.min(a.colStart,e-1),rowEnd:Math.min(a.rowEnd,t),colEnd:Math.min(a.colEnd,e)})).filter(a=>a.rowEnd>a.rowStart&&a.colEnd>a.colStart)}function O(){return!s||!i?null:{r1:Math.min(s.row,i.row),r2:Math.max(s.row,i.row),c1:Math.min(s.col,i.col),c2:Math.max(s.col,i.col)}}function Q(){T.innerHTML="",o.cols.forEach((t,e)=>{const a=document.createElement("div");a.className="track-row",a.innerHTML=`<span class="track-idx">C${e+1}</span>`;const r=document.createElement("input");r.type="text",r.value=t,r.setAttribute("aria-label",`Column ${e+1} track size`),r.addEventListener("change",()=>{o.cols[e]=r.value.trim()||"1fr",w(),u()}),a.appendChild(r),T.appendChild(a)}),k.innerHTML="",o.rows.forEach((t,e)=>{const a=document.createElement("div");a.className="track-row",a.innerHTML=`<span class="track-idx">R${e+1}</span>`;const r=document.createElement("input");r.type="text",r.value=t,r.setAttribute("aria-label",`Row ${e+1} track size`),r.addEventListener("change",()=>{o.rows[e]=r.value.trim()||"1fr",w(),u()}),a.appendChild(r),k.appendChild(a)})}function X(){if(V.textContent=String(o.areas.length),h.innerHTML="",o.areas.length===0){h.innerHTML='<div style="font-size:12px;color:var(--muted)">Drag across cells on the grid to add an area.</div>';return}o.areas.forEach(t=>{const e=document.createElement("div");e.className="area-item";const a=document.createElement("span");a.className="area-swatch",a.style.background=t.color;const r=document.createElement("input");r.type="text",r.value=t.name,r.addEventListener("input",()=>{t.name=r.value,q(),u()});const n=document.createElement("span");n.className="area-coords",n.textContent=`${t.rowStart}/${t.colStart}/${t.rowEnd}/${t.colEnd}`;const l=document.createElement("button");l.type="button",l.className="area-del danger",l.textContent="×",l.title="Remove area",l.addEventListener("click",()=>{o.areas=o.areas.filter(p=>p.id!==t.id),d()}),e.append(a,r,n,l),h.appendChild(e)})}function D(t){t.style.gridTemplateColumns=o.cols.join(" "),t.style.gridTemplateRows=o.rows.join(" "),t.style.columnGap=`${o.colGap}px`,t.style.rowGap=`${o.rowGap}px`}function R(){const t=O();g.querySelectorAll("[data-grid-cell]").forEach(e=>{const a=Number(e.dataset.row),r=Number(e.dataset.col),n=t!==null&&a>=t.r1&&a<=t.r2&&r>=t.c1&&r<=t.c2;e.classList.toggle("selecting",n)})}function q(){D(b),b.innerHTML="";for(const t of o.areas){const e=document.createElement("div");e.className="area-block",e.style.gridArea=`${t.rowStart} / ${t.colStart} / ${t.rowEnd} / ${t.colEnd}`,e.style.background=`${t.color}cc`,e.innerHTML=`
      <div class="area-block-top">
        <span>${t.name}</span>
        <button type="button" class="area-remove-btn" title="Delete area">×</button>
      </div>
      <span class="area-block-meta">grid-area: ${t.rowStart} / ${t.colStart} / ${t.rowEnd} / ${t.colEnd}</span>
    `,e.querySelector(".area-remove-btn").addEventListener("click",a=>{a.stopPropagation(),o.areas=o.areas.filter(r=>r.id!==t.id),d()}),b.appendChild(e)}}function w(){D(g),g.innerHTML="";for(let t=1;t<=o.rows.length;t++)for(let e=1;e<=o.cols.length;e++){const a=document.createElement("div");a.className="grid-cell",a.dataset.gridCell="1",a.dataset.row=String(t),a.dataset.col=String(e),a.textContent=`${t},${e}`,a.addEventListener("pointerdown",r=>{r.preventDefault(),s={row:t,col:e},i={row:t,col:e},R()}),a.addEventListener("pointerenter",()=>{s&&(i={row:t,col:e},R())}),g.appendChild(a)}q(),J.textContent=`${o.cols.length} cols × ${o.rows.length} rows · gap ${o.colGap}px/${o.rowGap}px`}function z(){return f==="tailwind"?U(o):f==="html"?H(o):A(o)}function u(){W.textContent=z()}function d(){y.value=String(o.cols.length),$.value=String(o.rows.length),C.value=String(o.colGap),L.value=String(o.rowGap),Q(),X(),w(),u()}window.addEventListener("pointerup",()=>{const t=O();if(t){const e={id:`area-${++F}`,name:`area-${o.areas.length+1}`,rowStart:t.r1,colStart:t.c1,rowEnd:t.r2+1,colEnd:t.c2+1,color:x[o.areas.length%x.length]};o.areas.push(e),s=null,i=null,d()}});y.addEventListener("change",()=>{const t=Math.max(1,Math.min(12,Number(y.value)||1));for(;o.cols.length<t;)o.cols.push("1fr");for(;o.cols.length>t;)o.cols.pop();j(),d()});$.addEventListener("change",()=>{const t=Math.max(1,Math.min(12,Number($.value)||1));for(;o.rows.length<t;)o.rows.push("1fr");for(;o.rows.length>t;)o.rows.pop();j(),d()});C.addEventListener("input",()=>{o.colGap=Math.max(0,Math.min(64,Number(C.value)||0)),w(),u()});L.addEventListener("input",()=>{o.rowGap=Math.max(0,Math.min(64,Number(L.value)||0)),w(),u()});B.addEventListener("change",()=>{const t=G[B.value];t&&(o=structuredClone(t.state),d(),m(`Loaded "${t.label}"`))});document.getElementById("btn-clear-areas").addEventListener("click",()=>{o.areas=[],d(),m("Cleared grid areas")});document.querySelectorAll(".code-tab").forEach(t=>{t.addEventListener("click",()=>{f=t.dataset.tab,document.querySelectorAll(".code-tab").forEach(e=>e.classList.toggle("active",e===t)),u()})});document.getElementById("btn-copy-code").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(z()),m(`Copied ${f.toUpperCase()} code`)}catch{m("Clipboard unavailable")}});document.getElementById("btn-download-html").addEventListener("click",()=>{const t=new Blob([H(o)],{type:"text/html;charset=utf-8"}),e=URL.createObjectURL(t),a=document.createElement("a");a.href=e,a.download="grid-layout.html",a.click(),URL.revokeObjectURL(e),m("Downloaded grid-layout.html")});d();

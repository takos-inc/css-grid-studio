import "./style.css";
import { AREA_COLORS, PRESETS, type GridAreaItem, type GridState } from "./presets";
import { generateCss, generateHtml, generateTailwind } from "./codegen";

type CodeTab = "css" | "tailwind" | "html";

let state: GridState = structuredClone(PRESETS.bento.state);
let activeTab: CodeTab = "css";
let dragStart: { row: number; col: number } | null = null;
let dragCurrent: { row: number; col: number } | null = null;
let areaSeq = 10;

const app = document.getElementById("app")!;
app.innerHTML = `
  <div class="app-shell">
    <header class="topbar">
      <div class="brand">
        <img src="/favicon.svg" alt="CSS Grid Studio" />
        <span>CSS Grid Studio</span>
        <span class="brand-sub">Visual CSS &amp; Tailwind Grid Generator</span>
      </div>
      <div class="topbar-actions">
        <select id="preset-select" aria-label="Layout preset">
          ${Object.entries(PRESETS)
            .map(([key, p]) => `<option value="${key}">${p.label}</option>`)
            .join("")}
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
              <input id="inp-cols" type="number" min="1" max="12" value="${state.cols.length}" />
            </div>
            <div class="field">
              <label for="inp-rows">Rows</label>
              <input id="inp-rows" type="number" min="1" max="12" value="${state.rows.length}" />
            </div>
            <div class="field">
              <label for="inp-col-gap">Column Gap (px)</label>
              <input id="inp-col-gap" type="number" min="0" max="64" value="${state.colGap}" />
            </div>
            <div class="field">
              <label for="inp-row-gap">Row Gap (px)</label>
              <input id="inp-row-gap" type="number" min="0" max="64" value="${state.rowGap}" />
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
`;

const inpCols = document.getElementById("inp-cols") as HTMLInputElement;
const inpRows = document.getElementById("inp-rows") as HTMLInputElement;
const inpColGap = document.getElementById("inp-col-gap") as HTMLInputElement;
const inpRowGap = document.getElementById("inp-row-gap") as HTMLInputElement;
const colTracksEl = document.getElementById("col-tracks")!;
const rowTracksEl = document.getElementById("row-tracks")!;
const areaListEl = document.getElementById("area-list")!;
const areaCountEl = document.getElementById("area-count")!;
const gridCellsEl = document.getElementById("grid-cells")!;
const gridAreasEl = document.getElementById("grid-areas")!;
const codeOutputEl = document.getElementById("code-output")!;
const stageSummaryEl = document.getElementById("stage-summary")!;
const presetSelect = document.getElementById("preset-select") as HTMLSelectElement;
const toastEl = document.getElementById("toast")!;

let toastTimer: number | undefined;
function showToast(msg: string) {
  toastEl.textContent = msg;
  toastEl.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl.classList.remove("visible"), 1800);
}

function clampAreas() {
  const maxR = state.rows.length + 1;
  const maxC = state.cols.length + 1;
  state.areas = state.areas
    .map((a) => ({
      ...a,
      rowStart: Math.min(a.rowStart, maxR - 1),
      colStart: Math.min(a.colStart, maxC - 1),
      rowEnd: Math.min(a.rowEnd, maxR),
      colEnd: Math.min(a.colEnd, maxC),
    }))
    .filter((a) => a.rowEnd > a.rowStart && a.colEnd > a.colStart);
}

function getSelectionRect() {
  if (!dragStart || !dragCurrent) return null;
  return {
    r1: Math.min(dragStart.row, dragCurrent.row),
    r2: Math.max(dragStart.row, dragCurrent.row),
    c1: Math.min(dragStart.col, dragCurrent.col),
    c2: Math.max(dragStart.col, dragCurrent.col),
  };
}

function renderTracks() {
  colTracksEl.innerHTML = "";
  state.cols.forEach((val, idx) => {
    const row = document.createElement("div");
    row.className = "track-row";
    row.innerHTML = `<span class="track-idx">C${idx + 1}</span>`;
    const input = document.createElement("input");
    input.type = "text";
    input.value = val;
    input.setAttribute("aria-label", `Column ${idx + 1} track size`);
    input.addEventListener("change", () => {
      state.cols[idx] = input.value.trim() || "1fr";
      renderStage();
      renderCode();
    });
    row.appendChild(input);
    colTracksEl.appendChild(row);
  });

  rowTracksEl.innerHTML = "";
  state.rows.forEach((val, idx) => {
    const row = document.createElement("div");
    row.className = "track-row";
    row.innerHTML = `<span class="track-idx">R${idx + 1}</span>`;
    const input = document.createElement("input");
    input.type = "text";
    input.value = val;
    input.setAttribute("aria-label", `Row ${idx + 1} track size`);
    input.addEventListener("change", () => {
      state.rows[idx] = input.value.trim() || "1fr";
      renderStage();
      renderCode();
    });
    row.appendChild(input);
    rowTracksEl.appendChild(row);
  });
}

function renderAreaList() {
  areaCountEl.textContent = String(state.areas.length);
  areaListEl.innerHTML = "";
  if (state.areas.length === 0) {
    areaListEl.innerHTML = `<div style="font-size:12px;color:var(--muted)">Drag across cells on the grid to add an area.</div>`;
    return;
  }
  state.areas.forEach((area) => {
    const row = document.createElement("div");
    row.className = "area-item";

    const sw = document.createElement("span");
    sw.className = "area-swatch";
    sw.style.background = area.color;

    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.value = area.name;
    nameInput.addEventListener("input", () => {
      area.name = nameInput.value;
      renderStageAreas();
      renderCode();
    });

    const coords = document.createElement("span");
    coords.className = "area-coords";
    coords.textContent = `${area.rowStart}/${area.colStart}/${area.rowEnd}/${area.colEnd}`;

    const del = document.createElement("button");
    del.type = "button";
    del.className = "area-del danger";
    del.textContent = "×";
    del.title = "Remove area";
    del.addEventListener("click", () => {
      state.areas = state.areas.filter((a) => a.id !== area.id);
      renderAll();
    });

    row.append(sw, nameInput, coords, del);
    areaListEl.appendChild(row);
  });
}

function applyGridStyle(el: HTMLElement) {
  el.style.gridTemplateColumns = state.cols.join(" ");
  el.style.gridTemplateRows = state.rows.join(" ");
  el.style.columnGap = `${state.colGap}px`;
  el.style.rowGap = `${state.rowGap}px`;
}

function updateSelectionHighlights() {
  const rect = getSelectionRect();
  gridCellsEl.querySelectorAll<HTMLElement>("[data-grid-cell]").forEach((cell) => {
    const r = Number(cell.dataset.row);
    const c = Number(cell.dataset.col);
    const active = rect !== null && r >= rect.r1 && r <= rect.r2 && c >= rect.c1 && c <= rect.c2;
    cell.classList.toggle("selecting", active);
  });
}

function renderStageAreas() {
  applyGridStyle(gridAreasEl);
  gridAreasEl.innerHTML = "";
  for (const area of state.areas) {
    const block = document.createElement("div");
    block.className = "area-block";
    block.style.gridArea = `${area.rowStart} / ${area.colStart} / ${area.rowEnd} / ${area.colEnd}`;
    block.style.background = `${area.color}cc`;
    block.innerHTML = `
      <div class="area-block-top">
        <span>${area.name}</span>
        <button type="button" class="area-remove-btn" title="Delete area">×</button>
      </div>
      <span class="area-block-meta">grid-area: ${area.rowStart} / ${area.colStart} / ${area.rowEnd} / ${area.colEnd}</span>
    `;
    block.querySelector(".area-remove-btn")!.addEventListener("click", (e) => {
      e.stopPropagation();
      state.areas = state.areas.filter((a) => a.id !== area.id);
      renderAll();
    });
    gridAreasEl.appendChild(block);
  }
}

function renderStage() {
  applyGridStyle(gridCellsEl);
  gridCellsEl.innerHTML = "";
  for (let r = 1; r <= state.rows.length; r++) {
    for (let c = 1; c <= state.cols.length; c++) {
      const cell = document.createElement("div");
      cell.className = "grid-cell";
      cell.dataset.gridCell = "1";
      cell.dataset.row = String(r);
      cell.dataset.col = String(c);
      cell.textContent = `${r},${c}`;
      cell.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        dragStart = { row: r, col: c };
        dragCurrent = { row: r, col: c };
        updateSelectionHighlights();
      });
      cell.addEventListener("pointerenter", () => {
        if (dragStart) {
          dragCurrent = { row: r, col: c };
          updateSelectionHighlights();
        }
      });
      gridCellsEl.appendChild(cell);
    }
  }
  renderStageAreas();
  stageSummaryEl.textContent = `${state.cols.length} cols × ${state.rows.length} rows · gap ${state.colGap}px/${state.rowGap}px`;
}

function getCurrentCode(): string {
  if (activeTab === "tailwind") return generateTailwind(state);
  if (activeTab === "html") return generateHtml(state);
  return generateCss(state);
}

function renderCode() {
  codeOutputEl.textContent = getCurrentCode();
}

function renderAll() {
  inpCols.value = String(state.cols.length);
  inpRows.value = String(state.rows.length);
  inpColGap.value = String(state.colGap);
  inpRowGap.value = String(state.rowGap);
  renderTracks();
  renderAreaList();
  renderStage();
  renderCode();
}

window.addEventListener("pointerup", () => {
  const rect = getSelectionRect();
  if (rect) {
    const newArea: GridAreaItem = {
      id: `area-${++areaSeq}`,
      name: `area-${state.areas.length + 1}`,
      rowStart: rect.r1,
      colStart: rect.c1,
      rowEnd: rect.r2 + 1,
      colEnd: rect.c2 + 1,
      color: AREA_COLORS[state.areas.length % AREA_COLORS.length],
    };
    state.areas.push(newArea);
    dragStart = null;
    dragCurrent = null;
    renderAll();
  }
});

inpCols.addEventListener("change", () => {
  const n = Math.max(1, Math.min(12, Number(inpCols.value) || 1));
  while (state.cols.length < n) state.cols.push("1fr");
  while (state.cols.length > n) state.cols.pop();
  clampAreas();
  renderAll();
});

inpRows.addEventListener("change", () => {
  const n = Math.max(1, Math.min(12, Number(inpRows.value) || 1));
  while (state.rows.length < n) state.rows.push("1fr");
  while (state.rows.length > n) state.rows.pop();
  clampAreas();
  renderAll();
});

inpColGap.addEventListener("input", () => {
  state.colGap = Math.max(0, Math.min(64, Number(inpColGap.value) || 0));
  renderStage();
  renderCode();
});

inpRowGap.addEventListener("input", () => {
  state.rowGap = Math.max(0, Math.min(64, Number(inpRowGap.value) || 0));
  renderStage();
  renderCode();
});

presetSelect.addEventListener("change", () => {
  const preset = PRESETS[presetSelect.value];
  if (preset) {
    state = structuredClone(preset.state);
    renderAll();
    showToast(`Loaded "${preset.label}"`);
  }
});

document.getElementById("btn-clear-areas")!.addEventListener("click", () => {
  state.areas = [];
  renderAll();
  showToast("Cleared grid areas");
});

document.querySelectorAll<HTMLButtonElement>(".code-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeTab = btn.dataset.tab as CodeTab;
    document.querySelectorAll(".code-tab").forEach((b) => b.classList.toggle("active", b === btn));
    renderCode();
  });
});

document.getElementById("btn-copy-code")!.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(getCurrentCode());
    showToast(`Copied ${activeTab.toUpperCase()} code`);
  } catch {
    showToast("Clipboard unavailable");
  }
});

document.getElementById("btn-download-html")!.addEventListener("click", () => {
  const blob = new Blob([generateHtml(state)], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "grid-layout.html";
  a.click();
  URL.revokeObjectURL(url);
  showToast("Downloaded grid-layout.html");
});

renderAll();

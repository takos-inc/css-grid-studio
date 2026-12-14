import type { GridState } from "./presets";

function compressTracks(tracks: string[]): string {
  if (tracks.length === 0) return "none";
  const allSame = tracks.every((t) => t === tracks[0]);
  if (allSame && tracks.length > 1) {
    return `repeat(${tracks.length}, ${tracks[0]})`;
  }
  return tracks.join(" ");
}

function sanitizeClass(name: string, fallback: string): string {
  const clean = name
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return clean || fallback;
}

export function generateCss(state: GridState): string {
  const lines: string[] = [
    ".grid-container {",
    "  display: grid;",
    `  grid-template-columns: ${compressTracks(state.cols)};`,
    `  grid-template-rows: ${compressTracks(state.rows)};`,
    `  column-gap: ${state.colGap}px;`,
    `  row-gap: ${state.rowGap}px;`,
    "}",
  ];
  state.areas.forEach((a, i) => {
    const cls = sanitizeClass(a.name, `item-${i + 1}`);
    lines.push("");
    lines.push(`.${cls} {`);
    lines.push(`  grid-area: ${a.rowStart} / ${a.colStart} / ${a.rowEnd} / ${a.colEnd};`);
    lines.push("}");
  });
  return lines.join("\n");
}

function twGap(px: number, axis: "gap" | "gap-x" | "gap-y"): string {
  if (px === 0) return `${axis}-0`;
  if (px % 4 === 0 && px <= 64) return `${axis}-${px / 4}`;
  return `${axis}-[${px}px]`;
}

export function generateTailwind(state: GridState): string {
  const uniformCols = state.cols.every((c) => c === "1fr");
  const uniformRows = state.rows.every((r) => r === "1fr");
  const colCls = uniformCols
    ? `grid-cols-${state.cols.length}`
    : `grid-cols-[${state.cols.map((c) => c.replace(/\s+/g, "_")).join("_")}]`;
  const rowCls = uniformRows
    ? `grid-rows-${state.rows.length}`
    : `grid-rows-[${state.rows.map((r) => r.replace(/\s+/g, "_")).join("_")}]`;
  const gapCls =
    state.colGap === state.rowGap
      ? twGap(state.colGap, "gap")
      : `${twGap(state.colGap, "gap-x")} ${twGap(state.rowGap, "gap-y")}`;

  const containerClass = `grid ${colCls} ${rowCls} ${gapCls}`;
  const children = state.areas.map((a) => {
    const colSpan = a.colEnd - a.colStart;
    const rowSpan = a.rowEnd - a.rowStart;
    const cls = [
      `col-start-${a.colStart}`,
      `col-span-${colSpan}`,
      `row-start-${a.rowStart}`,
      `row-span-${rowSpan}`,
    ].join(" ");
    return `  <div class="${cls}">${a.name}</div>`;
  });

  if (children.length === 0) {
    children.push(`  <!-- Drag on the canvas to define named areas -->`);
  }
  return `<div class="${containerClass}">\n${children.join("\n")}\n</div>`;
}

export function generateHtml(state: GridState): string {
  const css = generateCss(state);
  const children = state.areas
    .map((a, i) => `    <div class="${sanitizeClass(a.name, `item-${i + 1}`)}">${a.name}</div>`)
    .join("\n");
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>CSS Grid Layout</title>
  <style>
${css
  .split("\n")
  .map((l) => `    ${l}`)
  .join("\n")}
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
${children || "    <div>Grid item</div>"}
  </div>
</body>
</html>`;
}

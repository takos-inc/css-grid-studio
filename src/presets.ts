export interface GridAreaItem {
  id: string;
  name: string;
  rowStart: number;
  colStart: number;
  rowEnd: number;
  colEnd: number;
  color: string;
}

export interface GridState {
  cols: string[];
  rows: string[];
  colGap: number;
  rowGap: number;
  areas: GridAreaItem[];
}

export const AREA_COLORS = [
  "#0ea5e9",
  "#8b5cf6",
  "#10b981",
  "#f59e0b",
  "#ec4899",
  "#14b8a6",
  "#f97316",
  "#6366f1",
];

export const PRESETS: Record<string, { label: string; state: GridState }> = {
  bento: {
    label: "Bento Dashboard",
    state: {
      cols: ["1fr", "1fr", "1fr", "1fr"],
      rows: ["80px", "1fr", "1fr", "1fr"],
      colGap: 14,
      rowGap: 14,
      areas: [
        { id: "a1", name: "header", rowStart: 1, colStart: 1, rowEnd: 2, colEnd: 5, color: "#0ea5e9" },
        { id: "a2", name: "hero-kpi", rowStart: 2, colStart: 1, rowEnd: 4, colEnd: 3, color: "#8b5cf6" },
        { id: "a3", name: "activity", rowStart: 2, colStart: 3, rowEnd: 3, colEnd: 5, color: "#10b981" },
        { id: "a4", name: "metrics", rowStart: 3, colStart: 3, rowEnd: 4, colEnd: 4, color: "#f59e0b" },
        { id: "a5", name: "alerts", rowStart: 3, colStart: 4, rowEnd: 4, colEnd: 5, color: "#ec4899" },
        { id: "a6", name: "timeline", rowStart: 4, colStart: 1, rowEnd: 5, colEnd: 5, color: "#14b8a6" },
      ],
    },
  },
  holygrail: {
    label: "Holy Grail",
    state: {
      cols: ["220px", "1fr", "220px"],
      rows: ["72px", "1fr", "64px"],
      colGap: 12,
      rowGap: 12,
      areas: [
        { id: "h1", name: "header", rowStart: 1, colStart: 1, rowEnd: 2, colEnd: 4, color: "#0ea5e9" },
        { id: "h2", name: "sidebar", rowStart: 2, colStart: 1, rowEnd: 3, colEnd: 2, color: "#8b5cf6" },
        { id: "h3", name: "main", rowStart: 2, colStart: 2, rowEnd: 3, colEnd: 3, color: "#10b981" },
        { id: "h4", name: "aside", rowStart: 2, colStart: 3, rowEnd: 3, colEnd: 4, color: "#f59e0b" },
        { id: "h5", name: "footer", rowStart: 3, colStart: 1, rowEnd: 4, colEnd: 4, color: "#6366f1" },
      ],
    },
  },
  magazine: {
    label: "Editorial Magazine",
    state: {
      cols: ["1fr", "1fr", "1fr", "1fr", "1fr"],
      rows: ["1fr", "1fr", "1fr", "1fr"],
      colGap: 16,
      rowGap: 16,
      areas: [
        { id: "m1", name: "feature", rowStart: 1, colStart: 1, rowEnd: 3, colEnd: 4, color: "#ec4899" },
        { id: "m2", name: "spotlight", rowStart: 1, colStart: 4, rowEnd: 2, colEnd: 6, color: "#0ea5e9" },
        { id: "m3", name: "quote", rowStart: 2, colStart: 4, rowEnd: 4, colEnd: 6, color: "#f59e0b" },
        { id: "m4", name: "story-1", rowStart: 3, colStart: 1, rowEnd: 5, colEnd: 3, color: "#10b981" },
        { id: "m5", name: "story-2", rowStart: 3, colStart: 3, rowEnd: 5, colEnd: 4, color: "#8b5cf6" },
        { id: "m6", name: "promo", rowStart: 4, colStart: 4, rowEnd: 5, colEnd: 6, color: "#14b8a6" },
      ],
    },
  },
  saas: {
    label: "SaaS Workspace",
    state: {
      cols: ["68px", "240px", "1fr", "280px"],
      rows: ["56px", "1fr"],
      colGap: 10,
      rowGap: 10,
      areas: [
        { id: "s1", name: "rail", rowStart: 1, colStart: 1, rowEnd: 3, colEnd: 2, color: "#6366f1" },
        { id: "s2", name: "topbar", rowStart: 1, colStart: 2, rowEnd: 2, colEnd: 5, color: "#0ea5e9" },
        { id: "s3", name: "nav-tree", rowStart: 2, colStart: 2, rowEnd: 3, colEnd: 3, color: "#8b5cf6" },
        { id: "s4", name: "canvas", rowStart: 2, colStart: 3, rowEnd: 3, colEnd: 4, color: "#10b981" },
        { id: "s5", name: "inspector", rowStart: 2, colStart: 4, rowEnd: 3, colEnd: 5, color: "#f97316" },
      ],
    },
  },
  blank: {
    label: "Blank 5x5 Grid",
    state: {
      cols: ["1fr", "1fr", "1fr", "1fr", "1fr"],
      rows: ["1fr", "1fr", "1fr", "1fr", "1fr"],
      colGap: 12,
      rowGap: 12,
      areas: [],
    },
  },
};

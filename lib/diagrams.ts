/**
 * System diagrams for the case studies, drawn by components/visuals/SystemDiagram.
 * Node coordinates are box centres on a 960 x 520 canvas; zones are labelled bands.
 * `step` orders the animation: a dot crosses each edge in its step, so a request
 * visibly hops node to node. `exit`/`enter` pick box sides to route around others.
 */

export type EdgeKind = "main" | "fallback" | "feedback";
type Side = "t" | "b" | "l" | "r";

export type DiagramNode = {
  id: string;
  label: string;
  detail: string;
  at: [number, number];
};

export type DiagramEdge = {
  from: string;
  to: string;
  step: number;
  kind?: EdgeKind;
  label?: string;
  exit?: Side;
  enter?: Side;
};

export type Diagram = {
  title: string;
  zones: { label: string; x: number; y: number; w: number; h: number }[];
  nodes: DiagramNode[];
  edges: DiagramEdge[];
};

// Three horizontal bands: the user's side, the backend, and the services behind it.
const top = { x: 10, y: 10, w: 940, h: 130 };
const middle = { x: 10, y: 150, w: 940, h: 220 };
const bottom = { x: 10, y: 380, w: 940, h: 130 };

export const diagrams: Record<string, Diagram> = {
  cap2cook: {
    title: "How a pasted link becomes a recipe",
    zones: [
      { label: "Your device", ...top },
      { label: "API container, ASP.NET Core", ...middle },
      { label: "Google and Supabase", ...bottom },
    ],
    nodes: [
      { id: "app", label: "Cap2Cook app", detail: "web and Android", at: [150, 80] },
      { id: "api", label: "API", detail: "JWT, 3 imports an hour", at: [150, 215] },
      { id: "fetch", label: "Fetch page", detail: "HTTP, Chrome on 403", at: [330, 215] },
      { id: "jsonld", label: "JSON-LD", detail: "exact and free", at: [510, 215] },
      { id: "print", label: "Print page", detail: "cheap, 200+ chars", at: [510, 315] },
      { id: "gemini", label: "Gemini Flash-Lite", detail: "last resort, temp 0", at: [510, 445] },
      { id: "preview", label: "Recipe preview", detail: "parsed and tagged", at: [710, 215] },
      { id: "editor", label: "Editor", detail: "you fix, then save", at: [710, 80] },
      { id: "db", label: "Supabase", detail: "recipe and image", at: [870, 445] },
    ],
    edges: [
      { from: "app", to: "api", step: 1, label: "link" },
      { from: "api", to: "fetch", step: 2 },
      { from: "fetch", to: "jsonld", step: 3, label: "HTML" },
      { from: "jsonld", to: "preview", step: 4, label: "hit" },
      { from: "jsonld", to: "print", step: 4, kind: "fallback", label: "miss" },
      { from: "print", to: "gemini", step: 5, kind: "fallback", label: "miss" },
      { from: "gemini", to: "preview", step: 6, label: "JSON", exit: "r", enter: "b" },
      { from: "preview", to: "editor", step: 7 },
      { from: "editor", to: "db", step: 8, label: "save", exit: "r", enter: "t" },
    ],
  },

  receipto: {
    title: "From a photo to a saved receipt",
    zones: [
      { label: "Your phone", x: 10, y: 10, w: 780, h: 130 },
      { label: "Analysis API on Cloud Run", x: 10, y: 150, w: 780, h: 220 },
      { label: "Google AI and maps", x: 10, y: 380, w: 780, h: 130 },
      { label: "Firebase", x: 800, y: 10, w: 150, h: 500 },
    ],
    nodes: [
      { id: "app", label: "Receipto app", detail: "snap a receipt", at: [120, 80] },
      { id: "guard", label: "Guard and quota", detail: "10 scans a day", at: [120, 215] },
      { id: "prep", label: "Image prep", detail: "GPS from EXIF, 1600px", at: [300, 215] },
      { id: "vision", label: "Cloud Vision", detail: "OCR, a hint only", at: [300, 445] },
      { id: "gemini", label: "Gemini Flash-Lite", detail: "image, hint, schema", at: [500, 445] },
      { id: "geo", label: "Geocoder", detail: "only if no GPS", at: [710, 445] },
      { id: "result", label: "Draft receipt", detail: "JSON and warnings", at: [500, 280] },
      { id: "review", label: "Review form", detail: "nothing auto-saves", at: [500, 80] },
      { id: "store", label: "Firestore", detail: "saved on confirm", at: [875, 280] },
    ],
    edges: [
      { from: "app", to: "guard", step: 1, label: "photo" },
      { from: "guard", to: "prep", step: 2 },
      { from: "prep", to: "vision", step: 3, label: "JPEG" },
      { from: "vision", to: "gemini", step: 4, label: "OCR text" },
      { from: "gemini", to: "geo", step: 5, kind: "fallback", label: "address" },
      { from: "gemini", to: "result", step: 6 },
      { from: "geo", to: "result", step: 6, kind: "fallback", label: "location", exit: "t", enter: "r" },
      { from: "result", to: "review", step: 7, label: "draft" },
      { from: "review", to: "store", step: 8, label: "confirm", exit: "r", enter: "t" },
    ],
  },

  "artificial-scheduler": {
    title: "Predict, then prioritise, before the process competes",
    zones: [
      { label: "Linux kernel", ...top },
      { label: "User-space daemon, Python", ...middle },
      { label: "Storage", ...bottom },
    ],
    nodes: [
      { id: "exec", label: "exec tracepoint", detail: "sched_process_exec", at: [110, 80] },
      { id: "exit", label: "exit tracepoint", detail: "sched_process_exit", at: [870, 80] },
      { id: "ebpf", label: "eBPF perf buffer", detail: "pid and name", at: [110, 215] },
      { id: "features", label: "Fingerprint", detail: "ELF sections, psutil", at: [320, 215] },
      { id: "xgb", label: "XGBoost", detail: "predicts runtime", at: [530, 215] },
      { id: "kmeans", label: "K-means", detail: "1 of 5 classes", at: [740, 215] },
      { id: "renice", label: "renice", detail: "nice inside the class", at: [320, 315] },
      { id: "rebalance", label: "Rebalance", detail: "every 15 seconds", at: [110, 315] },
      { id: "log", label: "Exit handler", detail: "runtime vs prediction", at: [870, 315] },
      { id: "db", label: "SQLite", detail: "5,149 recorded runs", at: [870, 445] },
    ],
    edges: [
      { from: "exec", to: "ebpf", step: 1, label: "new PID" },
      { from: "ebpf", to: "features", step: 2 },
      { from: "features", to: "xgb", step: 3, label: "29 features" },
      { from: "xgb", to: "kmeans", step: 4, label: "runtime" },
      { from: "kmeans", to: "renice", step: 5, label: "class", exit: "b", enter: "r" },
      { from: "renice", to: "rebalance", step: 6, kind: "feedback", label: "re-sort" },
      { from: "exit", to: "log", step: 7, label: "PID ends" },
      { from: "log", to: "db", step: 8, label: "one row" },
      { from: "db", to: "xgb", step: 9, kind: "feedback", label: "offline retraining", exit: "l", enter: "b" },
    ],
  },

  "job-hunt-focus": {
    title: "One extension, no server: focus sessions and the tracker",
    zones: [
      { label: "What you see", ...top },
      { label: "Service worker, background.ts", ...middle },
      { label: "Chrome APIs and the web", ...bottom },
    ],
    nodes: [
      { id: "popup", label: "Popup", detail: "start focus, save jobs", at: [150, 80] },
      { id: "blocked", label: "Blocked page", detail: "time left, next to-dos", at: [450, 80] },
      { id: "tracker", label: "Tracker", detail: "Saved to Offer", at: [810, 80] },
      { id: "sw", label: "Service worker", detail: "timer, rules, checks", at: [150, 215] },
      { id: "checks", label: "Posting checks", detail: "up to 30 sites", at: [630, 215] },
      { id: "dnr", label: "Block rule", detail: "declarativeNetRequest", at: [150, 445] },
      { id: "alarms", label: "chrome.alarms", detail: "tick, phase end", at: [400, 445] },
      { id: "sites", label: "Job postings", detail: "fetched, no cookies", at: [630, 445] },
      { id: "storage", label: "chrome.storage", detail: "all data, locally", at: [870, 445] },
    ],
    edges: [
      { from: "popup", to: "sw", step: 1, label: "start focus" },
      { from: "sw", to: "dnr", step: 2, label: "block rule" },
      { from: "sw", to: "blocked", step: 3, label: "redirect", exit: "r", enter: "b" },
      { from: "sw", to: "alarms", step: 3, label: "timer", exit: "r", enter: "t" },
      { from: "alarms", to: "checks", step: 4, kind: "feedback", label: "every 3 hours", exit: "t", enter: "l" },
      { from: "checks", to: "sites", step: 5, label: "fetch" },
      { from: "sites", to: "storage", step: 6, label: "closed?" },
      { from: "storage", to: "tracker", step: 7, kind: "feedback", label: "live update" },
    ],
  },
};

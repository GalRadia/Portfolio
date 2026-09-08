/**
 * Canned inputs and outputs for the three project demos. Nothing here hits the
 * network: every demo replays this data so runs are deterministic and free.
 */

export type TraceStep = {
  text: string;
  tone: "out" | "dim" | "hit" | "miss";
  /** Simulated latency in ms, shown in the trace and used for pacing. */
  ms: number;
};

export type Cap2CookSource = {
  id: string;
  host: string;
  url: string;
  /** Which layer of the pipeline ends up winning. */
  resolvedBy: string;
  costUsd: number;
  trace: TraceStep[];
  recipe: {
    title: string;
    servings: number;
    time: string;
    lang: string;
    ingredients: string[];
    steps: number;
  };
};

export const cap2cookSources: Cap2CookSource[] = [
  {
    id: "instagram",
    host: "instagram.com",
    url: "https://instagram.com/p/Cx7k2QpN4rB/",
    resolvedBy: "llm",
    costUsd: 0.0004,
    trace: [
      { text: "GET /p/Cx7k2QpN4rB → 200", tone: "out", ms: 380 },
      { text: "og:meta → caption only, 1.4 kB", tone: "dim", ms: 120 },
      { text: "json-ld → miss", tone: "miss", ms: 90 },
      { text: "printer view → miss", tone: "miss", ms: 110 },
      { text: "gemini-2.5-flash → structured", tone: "hit", ms: 1180 },
      { text: "schema validate → ok", tone: "out", ms: 60 },
    ],
    recipe: {
      title: "עוגת שוקולד ללא קמח",
      servings: 8,
      time: "45 min",
      lang: "he",
      ingredients: [
        "200 g dark chocolate",
        "180 g butter",
        "5 eggs",
        "150 g sugar",
        "1 tsp vanilla",
        "pinch of salt",
      ],
      steps: 7,
    },
  },
  {
    id: "recipe-site",
    host: "seriouseats.com",
    url: "https://seriouseats.com/classic-shakshuka-recipe",
    resolvedBy: "json-ld",
    costUsd: 0,
    trace: [
      { text: "GET /classic-shakshuka-recipe → 200", tone: "out", ms: 240 },
      { text: "json-ld → Recipe schema found", tone: "hit", ms: 70 },
      { text: "llm → skipped, no cost", tone: "dim", ms: 20 },
      { text: "schema validate → ok", tone: "out", ms: 50 },
    ],
    recipe: {
      title: "Classic Shakshuka",
      servings: 4,
      time: "30 min",
      lang: "en",
      ingredients: [
        "6 eggs",
        "800 g crushed tomatoes",
        "1 onion, diced",
        "2 bell peppers",
        "3 cloves garlic",
        "2 tsp paprika",
      ],
      steps: 5,
    },
  },
  {
    id: "facebook",
    host: "facebook.com",
    url: "https://facebook.com/groups/israelicooks/posts/8841207",
    resolvedBy: "printer view",
    costUsd: 0,
    trace: [
      { text: "GET /groups/israelicooks/posts/8841207 → 200", tone: "out", ms: 410 },
      { text: "og:meta → truncated at 300 chars", tone: "dim", ms: 100 },
      { text: "json-ld → miss", tone: "miss", ms: 80 },
      { text: "printer view → full text recovered", tone: "hit", ms: 320 },
      { text: "llm → skipped, no cost", tone: "dim", ms: 20 },
      { text: "schema validate → ok", tone: "out", ms: 50 },
    ],
    recipe: {
      title: "Jerusalem Mixed Grill",
      servings: 6,
      time: "40 min",
      lang: "he",
      ingredients: [
        "500 g chicken hearts",
        "300 g chicken livers",
        "2 onions, sliced",
        "2 tsp turmeric",
        "2 tsp baharat",
        "4 pita breads",
      ],
      steps: 6,
    },
  },
];

export type ReceiptLine = {
  /** Character offset in the rendered receipt, used to time the OCR sweep. */
  row: number;
  name: string;
  qty: number;
  price: number;
  category: string;
};

export const receipt = {
  shop: "SUPER YUDA",
  branch: "Ramat Gan",
  date: "2026-02-14",
  time: "18:42",
  currency: "₪",
  lines: [
    { row: 5, name: "Milk 3% 1L", qty: 2, price: 6.9, category: "dairy" },
    { row: 6, name: "Cottage 5%", qty: 1, price: 7.4, category: "dairy" },
    { row: 7, name: "Pita x10", qty: 1, price: 12.5, category: "bakery" },
    { row: 8, name: "Tomatoes", qty: 1.2, price: 8.28, category: "produce" },
    { row: 9, name: "Cucumbers", qty: 0.8, price: 4.72, category: "produce" },
    { row: 10, name: "Chicken breast", qty: 1.1, price: 42.9, category: "meat" },
    { row: 11, name: "Olive oil 750ml", qty: 1, price: 38.9, category: "pantry" },
    { row: 12, name: "Coffee 200g", qty: 1, price: 24.9, category: "pantry" },
  ] satisfies ReceiptLine[],
  discounts: [{ label: "Club member -5%", amount: -7.72 }],
};

export const receiptTotal =
  receipt.lines.reduce((sum, line) => sum + line.price, 0) +
  receipt.discounts.reduce((sum, discount) => sum + discount.amount, 0);

/** Binaries the scheduler demo spawns. Bursts are in scheduler ticks. */
export const schedulerBinaries: { name: string; burst: number }[] = [
  { name: "grep", burst: 3 },
  { name: "curl", burst: 4 },
  { name: "node", burst: 22 },
  { name: "gcc", burst: 31 },
  { name: "ls", burst: 2 },
  { name: "python3", burst: 18 },
  { name: "ffmpeg", burst: 38 },
  { name: "tar", burst: 12 },
  { name: "make", burst: 26 },
  { name: "sed", burst: 3 },
  { name: "rsync", burst: 15 },
  { name: "jq", burst: 2 },
];

# galradia.com

Personal portfolio. A single keyboard-driven page where each project runs a live
simulation of itself instead of showing a screenshot.

## Stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4
(CSS-first, theme in `app/globals.css`) · framer-motion · lucide-react

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```

## Layout

```
app/            layout, page, globals.css, generated icons + OG image
components/
  shell/        status bar, command palette, shortcuts overlay, provider
  hero/         the typeable mini-shell
  demos/        the three project simulations + shared frame
  ui/           section markers, panels, bracketed controls
hooks/          scroll spy, dialog behaviour, reduced motion, mod key
lib/            content, projects, skills, sections, demo data, scheduler sim
```

All copy lives in `lib/content.ts`, `lib/projects.ts`, and `lib/skills.ts`.
Nothing in `components/` hardcodes prose.

## Keyboard

| Key | Action |
| --- | --- |
| `⌘K` / `ctrl K` / `/` | command palette |
| `g` then `h` `a` `p` `s` `c` | jump to a section |
| `j` / `k` | next / previous section |
| `?` | keybindings |
| `esc` | close |

The hero shell takes `help`, `whoami`, `ls`, `ls projects`, `cat about.md`,
`cat skills.json`, `open <project>`, `cd <section>`, `contact`, and `clear`.

## Demos

`components/demos/` holds three simulations. They are deterministic, replay from
canned data in `lib/demo-data.ts`, and **make no network calls** — there are no
API keys anywhere in this repo.

- **cap2cook** — replays the layered parse (`json-ld` → printer view → LLM) and
  materialises the structured recipe, including the per-path token cost.
- **receipto** — sweeps OCR down a receipt and builds the typed record, ending on
  the category split. Nothing "saves" until you confirm, mirroring the real app.
- **artificial-scheduler** — a CFS simulation (`lib/scheduler-sim.ts`) running the
  same workload twice: every process at nice 0, versus nice values derived from a
  predicted burst time. Averages compare only jobs both lanes have retired, so the
  delta is honest at every tick.

Everything respects `prefers-reduced-motion`: demos render their end state and
the shell stops animating.

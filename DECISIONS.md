# DECISIONS.md

**Track:** Part 2 — Premium Home Page
**Product:** Signal — API uptime & latency monitoring for indie devs / small teams (invented product)

## 1. Why this approach over the obvious alternative I rejected

The obvious fast path for a challenge like this is Tailwind + a component library (shadcn,
DaisyUI, etc.) — it's quick and hard to make ugly. I skipped it on purpose. Utility-class
soup and pre-built components are exactly what make landing pages look templated, and the
brief explicitly grades "does it look shipped, not scaffolded." Plain CSS with a small set
of custom properties (--accent, --bg, --text, etc.) took longer to write but let me make
specific, intentional choices — a signal-blue accent tied to the monitoring theme, a
monospace font for anything numeric (latency, timestamps, status codes) to reinforce "this
is a technical product," and a real dark theme built from the same variables rather than a
second pass bolted on afterward.

I also rejected putting the whole page in one App.jsx/index.html file, even though it
would have shipped faster. Every section is its own component with its own CSS file, and
shared logic (useTheme, useReveal, useKonami) lives in its own hook. Slower to build, but
it means I can point to exactly one file per question in the follow-up call instead of
scrolling through one 600-line blob.

## 2. One trade-off I made under the time limit

I didn't build a real dashboard product behind this — the "Monitors" table and incident log
in the Product Showcase section are static sample data, not a live API. With a real week I'd
build a minimal backend that actually pings a couple of public endpoints on an interval and
stores latency history, then point the same React components at real data instead of a
hardcoded array. The component structure is already set up for that swap — ProductShowcase.jsx
and DashboardMock.jsx each pull from a local array that could just as easily be a fetch() result.

I also skipped automated tests entirely given the time budget. With a real week I'd add basic
component tests for the theme toggle and the reveal-on-scroll behavior, since those are the
two pieces of actual JS logic on the page.

## 3. Where I used AI tools, and what I verified/changed

I used Claude to scaffold the component structure, write the CSS custom-property theme
system, and generate the initial copy for each section. I personally verified:
- The build actually compiles and runs (npm run build succeeds, no console errors).
- Every component's CSS import path is correct and scoped to that component only.
- The copy has no fabricated numbers, testimonials, or logos — every claim is either
  generic ("free for up to 3 monitors") or explicitly sample data (the incident log,
  the monitor table).
- Responsive behavior at 390px and 1440px, and dark mode, by testing both manually.
- I read and can explain every hook (useTheme, useReveal, useKonami) and every
  component's purpose without referring back to the AI output.
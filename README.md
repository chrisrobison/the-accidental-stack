# The Unnecessary Stack

*Building Modern Software Without the Baggage* — Christopher Robison

## Repository Layout

- [`the-unnecessary-stack.md`](./the-unnecessary-stack.md) — Complete assembled manuscript.
- [`chapters/`](./chapters/) — Individual Markdown files for the Introduction, Chapters 1–14, and Notes & Further Reading.
- [`STYLE_GUIDE.md`](./STYLE_GUIDE.md) — Editorial voice guide and chapter ownership map.
- [`benchmark/`](./benchmark/) — Reproducible Chapter 11 head-to-head comparison (**Venue Bookings Manager** built once in browser-native HTML/CSS/ESM and once in React 19 + Vite 7).

## Running the Chapter 11 Benchmark & Tests

Requires Node.js 22+.

```bash
cd benchmark

# Run shared domain unit tests + live HTTP API tests
node --test tests/benchmark.test.mjs

# Re-run clean install, production build, and byte measurements
node measure.mjs

# Serve either app locally with the shared JSON API
node server.mjs ./native 8080
# or (after building benchmark/react):
node server.mjs ./react/dist 8080
```

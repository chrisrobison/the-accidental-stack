# The Accidental Stack

*How Software Got Complicated and What We Can Do About It*

**Christopher Robison**

**[Read online](https://chrisrobison.github.io/the-accidental-stack/)** · **[Download PDF](https://chrisrobison.github.io/the-accidental-stack/downloads/the-accidental-stack.pdf)** · **[Download EPUB](https://chrisrobison.github.io/the-accidental-stack/downloads/the-accidental-stack.epub)**

Modern web stacks accumulated one reasonable solution at a time. Now that the browser has grown into a capable application platform, some of those original solutions should be re-examined. This book takes a practical, historically grounded look at what web tooling brought us, what browsers now provide natively, and how to choose an architecture deliberately. Frameworks and build tools may be the right choice; the goal is to understand the trade before making it.

## Repository Layout

- [`the-accidental-stack.md`](./the-accidental-stack.md): Complete assembled manuscript.
- [`chapters/`](./chapters/): Individual Markdown files for the Introduction, Chapters 1–14, Notes and Further Reading, Colophon, and About the Author.
- [`docs/`](./docs/): Static HTML/CSS website, PDF, and EPUB published to GitHub Pages.
- [`benchmark/`](./benchmark/): Reproducible Chapter 11 head-to-head comparison (**Venue Bookings Manager** built once in browser-native HTML/CSS/ESM and once in React 19 + Vite 7).

## Website, EPUB and PDF

The site in [`docs/`](./docs/) is plain HTML and CSS. The chapter pages, EPUB and PDF are generated from `chapters/`, so after editing a chapter, rebuild and commit the result (needs Python 3, pandoc and Google Chrome):

```bash
python3 scripts/build-site.py
```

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

## License

The book text is licensed under [CC BY-NC-SA 4.0](./LICENSE-CC-BY-NC-SA-4.0.txt). The benchmark and the code samples in the book are licensed under the [MIT License](./LICENSE-MIT.txt). See [LICENSE.md](./LICENSE.md) for details.

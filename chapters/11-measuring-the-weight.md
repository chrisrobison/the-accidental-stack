# Part IV: Prove It

## Chapter 11: Measuring the Weight

Question the usual stack long enough and someone will rightly ask for numbers.

I welcome that question, though I distrust most framework benchmarks. It is ridiculously easy to rig a comparison so your favorite approach looks unbeatable: pick a toy task that flatters your tool, omit real-world edge cases, tune your own code carefully, and compare it against a bloated starter template nobody would ship in production.

A tiny Hello World doesn't prove much. What matters is what an architecture costs across real work: setup, source code, shipped bytes, browser performance, and maintenance.

### A fair head-to-head: Venue Bookings Manager

To measure something concrete instead of waving hands, I built the same small, realistic application twice: once in **browser-native HTML, CSS, and ES modules**, and once in **React + Vite**.

Both apps talk to the exact same local JSON API server and implement the exact same specification:

- Fetch and render a table of venue bookings (`GET /api/bookings`).
- Live search (debounced 200ms) and status filtering (`all`, `inquiry`, `confirmed`, `cancelled`).
- Stale-response protection using `AbortController` and a request sequence counter so slow earlier responses never overwrite newer queries.
- Live summary counts (`Showing`, `Confirmed`, `Inquiries`, `Cancelled`).
- Inline edit panel with client- and server-side validation (`PATCH /api/bookings/:id`), disabled submit state while saving, clear loading/error/empty banners, and keyboard focus management.
- Identical visual styling (`styles.css`), identical pure validation and summary logic (`domain.js`), and identical HTTP client code (`api.js`).

Crucially, the React version is **lean and idiomatic**: just `react`, `react-dom`, `vite`, and `@vitejs/plugin-react`. No router, no state library, no CSS-in-JS, no component kit. And we measure React's **minified, tree-shaken production build** (`vite build`), never dev mode.

### The real numbers

Both versions were measured on Linux x64 with Node `v22.23.5`, React `19.3.1`, and Vite `7.3.8`. Shared domain unit tests and live HTTP API tests (`node --test`) passed 5/5 checks, and both `native/` and `react/dist/` served cleanly from the same HTTP server. Compressed sizes use gzip level 9 per deployed file.

| Metric | Browser-Native | React 19 + Vite 7 | Ratio / Delta |
|---|---:|---:|---:|
| Clean `npm install` time | 0 ms | 12,344 ms (~12.3 s) | N/A |
| Installed packages (`package-lock.json`) | 0 | 115 | +115 packages |
| `node_modules` disk footprint | 0 B (0 files) | 38.7 MB (2,273 files) | +38.7 MB |
| Production build time (`vite build`) | 0 ms | 2,289 ms (~2.3 s) | N/A |
| First-party source files | 5 | 8 *(incl. config/entry)* | +3 files |
| First-party source lines | 457 | 434 | **-23 lines (React)** |
| First-party source bytes | 13,837 B | 13,804 B | ~equal |
| Deployed files | 5 | 3 *(bundled + hashed)* | **-2 requests (React)** |
| Deployed total (raw) | 13,837 B | 231,359 B | 16.7× larger |
| Deployed total (gzip-9) | 4,702 B | 72,400 B | 15.4× larger |
| Deployed JS only (raw) | 8,437 B | 229,037 B | 27.1× larger |
| Deployed JS only (gzip-9) | 2,843 B | 71,307 B | 25.1× larger |

Look at the breakdown file by file:

- **Browser-native deployed files (raw / gzip-9):** `index.html` (3,066 / 953 B), `styles.css` (2,334 / 906 B), `app.js` (6,249 / 1,802 B), `domain.js` (1,289 / 594 B), `api.js` (899 / 447 B). Notice that this is **unminified source code** served straight off disk, and it is still under 4.7 KB gzipped in total.
- **React + Vite deployed files (raw / gzip-9):** `index.html` (388 / 273 B), `assets/index-DnYkROXQ.css` (1,934 / 820 B), `assets/index-CAQUZaZk.js` (229,037 / 71,307 B).

Even with no extra runtime libraries (no router, no Redux, no date library, no UI kit), this React + Vite implementation used **115 development/install packages, 38.7 MB across 2,273 files on disk, and about 25× more gzipped JavaScript** in the deployed artifact. Those are measurements of these two implementations and configurations, not fixed costs for every React or browser-native application.

### Publish the inconvenient parts too

If you only stare at the bottom rows of that table, it looks like a blowout. Look closer at the middle rows, because they tell a much more interesting and honest story.

**1. React took slightly *less* first-party code to write.**
434 lines versus 457 lines, and virtually identical source bytes (13,804 B vs. 13,837 B). Why? Because JSX let us declare the table, badges, empty state, and controlled form directly from state. In the browser-native `app.js`, we had to write explicit imperative helpers (`renderBanner`, `renderSummary`, `renderTable`, `renderEditor`, `populateEditor`) and remember to call the right ones after every state transition.

For a single screen like this, manual DOM rendering is completely manageable: just 230 lines of clear, readable JavaScript. Stretch that screen into a deeply interactive editor with twenty interdependent panels and live cross-filtering, and React's declarative rendering may save enough engineering effort to justify those 71 kilobytes. We haven't measured such an editor here.

**2. Vite gave us fewer files and content-hashed caching for free.**
The React build produced 3 files (`index.html`, one hashed CSS file, one hashed JS bundle). You can serve `assets/index-*.js` with `Cache-Control: public, max-age=31536000, immutable` safely on day one. The browser-native version serves 5 unbundled files at static URLs. They are fast over HTTP/2, but if you want aggressive immutable caching without stale-file bugs, you still need a versioning or deploy-manifest step.

**3. These numbers don't measure everything.**
Setup, disk, build, and transfer weight are objective and reproducible, which is why they're easy to publish cleanly. They do *not* measure cold-start browser paint latency on a low-end phone, runtime frame drops under 5,000 rows, or how fast an unfamiliar developer adds a new feature six months later. The measurement script also regenerates the npm lockfile during a clean install; a future run can resolve different package versions or take a different amount of time. The recorded versions and results are a snapshot, not a promise that the same totals will hold indefinitely.

### How to measure the rest on your own apps

Before you argue over architecture inside your own team, measure across six distinct categories and never collapse them into one fake score:

| Category | What to actually measure |
|---|---|
| **Setup** | Clean-checkout install time, disk footprint, required runtime/tooling versions |
| **Artifact** | Deployed file count, compressed JS and total transfer bytes, cacheability |
| **Runtime** | Cold vs. warm load in DevTools, network waterfall, interaction latency under realistic data |
| **Correctness** | Shared acceptance tests, keyboard navigation, and behavior under broken networks or out-of-order responses |
| **Maintenance** | Time and friction for a second engineer to add a real requirement (e.g., adding a cancellation reason across filter, editor, API, and summary) |
| **Longevity** | Open the repo again in a year. Does it still run on today's machine without an afternoon of dependency surgery? |

That last row rarely shows up in synthetic benchmarks, yet it's the one that bites hardest in real life. Look back at our table: `native/` has **0 packages** that can deprecate, break on a Node upgrade, or trigger a transitive security audit next year. `react/` has **115**, before you've even installed a router or a form library.

For this screen, we know exactly what we traded: the native version shipped less code without a required build, while React used slightly fewer source lines and Vite produced a conveniently cacheable artifact. What we don't know is the long-term cost of maintaining either approach in your organization. If your established React component library or developer experience saves enough time, that runtime may be a bargain. Measuring both sides honestly lets you make that call with your eyes open instead of guessing.

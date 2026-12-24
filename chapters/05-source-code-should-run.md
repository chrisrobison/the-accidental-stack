## Chapter 5: Source Code Should Run

There is a quiet relief in deleting a `dist/` folder and realizing you don't need a build watcher running in a terminal tab just to edit a webpage.

Whenever practical, I prefer the source code I write to run directly on the platform it targets. For web applications written with native HTML, CSS and JavaScript, the files in the editor can be the exact files the browser loads and executes. A compiler is worth considering when it buys something valuable, such as static checks or a declarative language the platform doesn't provide.

That doesn't restrict you to trivial one-file toys. You still get modules, encapsulated components, clean separation between business logic and UI, and automated tests, all without a mandatory compiler sitting between saving a file and seeing it work.

### A mini interactive component, zero build

Suppose you're building a live door-count widget for a venue, something staff can tap on a tablet at the entrance to track attendance against capacity, get a clear warning as the room fills up, and notify the rest of the page whenever the count changes.

Four files are all it takes:

```text
door-counter/
  index.html
  styles.css
  counter.js
  door-counter.js
```

Start with the domain logic in a plain ES module that knows nothing about the DOM:

```js
// counter.js
export function createCounterState({ capacity, count = 0, warnAt = 0.85 }) {
  if (!Number.isSafeInteger(capacity) || capacity <= 0) {
    throw new RangeError('Capacity must be a positive whole number');
  }
  const clamped = Math.max(0, Math.min(count, capacity));
  return { capacity, count: clamped, warnAt };
}

export function stepCount(state, delta) {
  const next = Math.max(0, Math.min(state.count + delta, state.capacity));
  return { ...state, count: next };
}

export function getStatus(state) {
  const ratio = state.count / state.capacity;
  if (state.count >= state.capacity) return 'full';
  if (ratio >= state.warnAt) return 'near-capacity';
  return 'open';
}
```

Because `counter.js` has zero DOM calls, you can run unit tests on it directly in Node in milliseconds.

Now wrap that logic in a native Custom Element using Shadow DOM and a Constructable Stylesheet shared across every instance of the component:

```js
// door-counter.js
import { createCounterState, stepCount, getStatus } from './counter.js';

const sheet = new CSSStyleSheet();
sheet.replaceSync(`
  :host {
    display: inline-grid;
    gap: 0.75rem;
    padding: 1rem;
    border: 1px solid #d0d7de;
    border-radius: 0.5rem;
    font: 1rem/1.4 system-ui, sans-serif;
  }
  .readout { font-size: 1.5rem; font-weight: 600; margin: 0; }
  .status[data-state="near-capacity"] { color: #9a6700; }
  .status[data-state="full"] { color: #cf222e; font-weight: 600; }
  .controls { display: flex; gap: 0.5rem; }
  button { font: inherit; padding: 0.5rem 0.9rem; cursor: pointer; }
`);

export class DoorCounter extends HTMLElement {
  static observedAttributes = ['capacity', 'count'];

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.adoptedStyleSheets = [sheet];
    this.state = createCounterState({ capacity: 100 });
    this.requestedCount = 0;

    this.shadowRoot.innerHTML = `
      <p class="readout"></p>
      <p class="status" aria-live="polite"></p>
      <div class="controls">
        <button type="button" data-delta="-1" aria-label="Remove one guest">-1</button>
        <button type="button" data-delta="1" aria-label="Add one guest">+1</button>
        <button type="button" data-reset>Reset</button>
      </div>
    `;

    this.readout = this.shadowRoot.querySelector('.readout');
    this.statusEl = this.shadowRoot.querySelector('.status');

    this.shadowRoot.querySelector('.controls').addEventListener('click', (event) => {
      const btn = event.target.closest('button');
      if (!btn) return;
      if (btn.hasAttribute('data-reset')) {
        this.updateState({ ...this.state, count: 0 });
      } else {
        this.updateState(stepCount(this.state, Number(btn.dataset.delta)));
      }
    });
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(name, _oldValue, newValue) {
    const parsed = Number.parseInt(newValue, 10);
    if (!Number.isSafeInteger(parsed)) return;

    // Attributes can arrive in either order, so remember the requested count
    // and apply it again whenever the capacity changes.
    if (name === 'capacity' && parsed > 0) {
      this.state = createCounterState({ ...this.state, capacity: parsed, count: this.requestedCount });
    } else if (name === 'count' && parsed >= 0) {
      this.requestedCount = parsed;
      this.state = createCounterState({ ...this.state, count: parsed });
    }
    this.render();
  }

  updateState(nextState) {
    if (nextState.count === this.state.count) return;
    this.state = nextState;
    this.requestedCount = nextState.count;
    this.render();
    this.dispatchEvent(new CustomEvent('count-changed', {
      bubbles: true,
      composed: true,
      detail: { ...this.state, status: getStatus(this.state) }
    }));
  }

  render() {
    const status = getStatus(this.state);
    const remaining = this.state.capacity - this.state.count;
    this.readout.textContent = `${this.state.count} / ${this.state.capacity}`;
    this.statusEl.dataset.state = status;
    this.statusEl.textContent = status === 'full'
      ? 'At capacity'
      : `${remaining} remaining`;
  }
}

customElements.define('door-counter', DoorCounter);
```

Drop it into an ordinary HTML page alongside a listener for the custom event:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Main Room Door Count</title>
  <link rel="stylesheet" href="./styles.css">
  <script type="module" src="./door-counter.js"></script>
</head>
<body>
  <main>
    <h1>Main Room</h1>
    <door-counter id="door" capacity="250" count="210"></door-counter>
    <p id="log"></p>
  </main>
  <script type="module">
    document.querySelector('#door').addEventListener('count-changed', (event) => {
      const { count, capacity, status } = event.detail;
      document.querySelector('#log').textContent =
        `Last update: ${count}/${capacity} (${status})`;
    });
  </script>
</body>
</html>
```

With a few lines in `styles.css` for page typography and spacing, you have an encapsulated, accessible, reusable interactive component with clean event boundaries and pure, testable logic underneath. No bundler. No transpiler. No `package.json`.

### Serving it locally (no magic dev server required)

Native ES modules enforce standard CORS and MIME-type rules, so you'll generally serve modular apps over HTTP rather than double-clicking `index.html` off the filesystem.

That still requires zero frontend build tooling. I keep **Apache** running locally on my machine: save a file in Vim, refresh the browser, done. If you don't run Apache, nginx, Caddy, or a one-liner like `python3 -m http.server 8080 --bind 127.0.0.1` works just as well.

A static HTTP server sending files off disk is fundamentally different from a compilation daemon transforming your source into different code before the browser can understand it. I use tools constantly: Vim, Git, Apache, browser DevTools, test runners. What I avoid is making a build pipeline a permanent prerequisite for running my source code.

### Try from a CDN, then vendor what sticks

Native modules import relative paths cleanly out of the box. When you want a named module specifier instead of hardcoded paths scattered across twenty files, the browser gives you **import maps**:

```html
<script type="importmap">
{
  "imports": {
    "marked": "./vendor/marked-15.0.0.esm.js"
  }
}
</script>
<script type="module">
  import { marked } from "marked";
</script>
```

When I'm experimenting with an external browser-ready module, my workflow is simple: **first pull it in from a CDN** to see if it actually earns its place. If I'm still using it once the feature settles down, **I vendor a pinned local copy** into `./vendor/` and update the one line in the import map.

Why bother vendoring? Because a remote CDN URL is a live runtime dependency. CDNs go down, change URL schemes, get bought, or become supply-chain targets. A pinned file sitting right inside your repo means your app still works five years from now without asking permission from a third-party server. (And remember: copying a library into `./vendor/` doesn't make it "zero-dependency"; you still own keeping track of security updates for it. You've just eliminated the toolchain and network fragility around loading it.)

### Plain JavaScript, Vim, and optional type checks

Let's be honest about TypeScript. Static type checking catches real bugs on large teams and makes big refactors safer. What drives me crazy is turning a type checker into a mandatory compile step for code that is 95 percent plain JavaScript.

Personally, I live in Vim rather than a heavyweight IDE, so I write plain JavaScript day to day. I still try to write clean JSDoc comments to document function shapes and contracts for the next human reading the file, even if I'm not staring at IDE hover tooltips all afternoon.

If you *are* on a team that wants TypeScript's type checking without giving up directly runnable JavaScript, there's a pragmatic middle ground: annotate public boundaries with JSDoc, add `// @ts-check`, and run `tsc --noEmit --allowJs --checkJs` in CI:

```js
// @ts-check

/**
 * @typedef {{ capacity: number, count: number, warnAt: number }} CounterState
 */

/**
 * @param {CounterState} state
 * @param {number} delta
 * @returns {CounterState}
 */
export function stepCount(state, delta) {
  const next = Math.max(0, Math.min(state.count + delta, state.capacity));
  return { ...state, count: next };
}
```

The checker validates your types; the browser ignores the comments and runs the exact file you saved. It's wordier than TypeScript, but you keep the safety check without putting a transpiler between your source and the browser.

### Development vs. production delivery

Keeping development no-build doesn't forbid you from running a build step for production when real numbers justify it.

For small-to-medium apps, HTTP/2 or HTTP/3 with gzip or Brotli compression and sane cache headers is often plenty fast as-is. If you end up with hundreds of tiny modules creating a measurable request waterfall on slow connections, bundle or preload them. If you want content-hashed asset filenames for aggressive long-term caching, generate them at deploy time. Several of my own projects ship a single-file built artifact for distribution while keeping day-to-day development completely build-free.

Two operational rules apply either way:
1. **Test what you actually deploy**, not just your local source tree.
2. **Never set indefinite `immutable` caching on unversioned URLs**, and be ruthless about testing Service Worker updates so users don't get stuck mixing old and new modules across a release.

### Budget for verification

A compilation pipeline and a verification pipeline are separate choices. If you can dispense with the former, spend the saved effort on the latter: fast unit tests for pure domain modules, real browser tests that exercise clicks and keyboard navigation, accessibility checks, and performance traces. A framework's test ecosystem or compile-time checks may also be worth adopting, depending on the project.

Some of those test tools will live in `devDependencies` with their own configs. That's fine. They run in your verification pipeline, not inside your user's browser, and they never stop someone from cloning the repo, serving the folder, and reading the exact code that executes.

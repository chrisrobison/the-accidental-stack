# Part II — The Platform Grew Up

## Chapter 4: The Browser Is the Platform

There wasn't a single eureka moment when the web browser became a real application platform. It was a slow, steady buildup over a decade until one day I looked around and thought: *wait—we can do practically everything natively now.*

Custom Elements and Shadow DOM. HTML `<template>` and `<slot>`. Constructable Stylesheets so components can share styles cleanly. Native ES modules and dynamic `import()`. `Proxy` and `Reflect`. `CustomEvent` and `EventTarget` for built-in pub/sub. Service Workers, Fetch, Promises, and `async`/`await`. IndexedDB. CSS Grid, container queries, and the View Transition API.

Stack those together on top of a runtime that already handles networking, TLS, text shaping, layout, media decoding, accessibility trees, and hardware-accelerated compositing across almost every device on earth, and something odd stands out about modern web development: we have one of the most capable cross-platform runtimes ever shipped, and half our engineering energy goes into trying not to program it directly.

Building directly on the browser isn't coding without abstractions. It's using the massive, standardized abstraction your users already have installed.

### Start with HTML that already works

HTML carries real behavior out of the box. A `<button>` already knows how to receive focus, fire on Space and Enter, and announce itself to a screen reader. A `<form>` already handles submission, native constraint validation, and `FormData`. A `<dialog>` already handles top-layer stacking and Escape dismissal.

Watch how often modern frontend stacks throw all of that away—rendering clickable `<div>` elements and then installing three packages to rebuild keyboard focus, ARIA roles, and form state from scratch.

Start with the native element and ask what's actually missing:

```html
<form action="/search" method="get" role="search">
  <label for="query">Search events</label>
  <input id="query" name="q" type="search" required>
  <button>Search</button>
</form>
```

If the server responds to `/search`, that's already a working feature before a single byte of JavaScript runs. Add a small script to intercept submission and update results inline, and you get a smooth client experience with a rock-solid fallback underneath. Not every app can work without JavaScript—a WebGL game or timeline editor obviously needs it—yet starting from real HTML semantics saves you from reinventing browser mechanics you already own.

### CSS grew up

I still remember when putting three boxes in a row on a webpage felt like negotiating a treaty between four browser engines using floats, negative margins, and `clearfix` hacks.

That world is gone. CSS Grid and Flexbox handle real application layouts natively. Custom properties give you live design tokens without a preprocessor. **Container queries** let a component adapt to the space it actually sits in instead of guessing from the viewport width:

```css
.card-slot {
  container-type: inline-size;
}

.event-card {
  display: grid;
  gap: 0.75rem;
}

@container (min-width: 28rem) {
  .event-card {
    grid-template-columns: 1fr auto;
    align-items: center;
  }
}
```

And the **View Transition API** lets you animate state changes—and even full page navigations—using `document.startViewTransition()` instead of hauling in a client-side router just to get smooth screen transitions.

CSS still requires discipline. Naming, cascade boundaries, and shared tokens matter. The difference is that the language itself now gives you the tools to manage them without a compilation pipeline.

### JavaScript became a complete application language

For years, developers reached for libraries just to survive JavaScript's rough edges. Look at what's now baked straight into the language and runtime:

- **ES modules and dynamic `import()`** give you explicit dependency graphs and on-demand lazy loading with zero bundler required to execute them.
- **Promises and `async`/`await`** turned asynchronous code from nested callback pyramids into readable linear logic—no utility library needed.
- **`Proxy` and `Reflect`** let you intercept property reads and writes cleanly at the language level, which is the exact foundation you need if you ever want lightweight reactive state without adopting a full framework.
- **`EventTarget` and `CustomEvent`** give every browser tab a built-in publish/subscribe mechanism.

None of these are niche tricks. They're standard JavaScript, supported everywhere, and they eliminate entire categories of glue libraries that used to be automatic installs.

### Native components, all the way down

Web Components aren't a single API; they're four pieces that fit together cleanly:

- **Custom Elements** let you register new HTML tags backed by standard JavaScript classes.
- **Shadow DOM** encapsulates internal markup and styles so a component doesn't accidentally break—or get broken by—the rest of the page.
- **`<template>` and `<slot>`** give you inert reusable markup and clean projection for caller-supplied content.
- **Constructable Stylesheets** (`new CSSStyleSheet()` paired with `shadowRoot.adoptedStyleSheets`) let dozens or hundreds of component instances share a single parsed stylesheet in memory instead of duplicating `<style>` tags across every shadow root.

What makes Custom Elements genuinely powerful is the boundary they create. A well-designed element speaks pure DOM to the outside world: attributes for simple config, properties and methods for rich data, custom events for notifications, slots for content, and CSS custom properties or `::part()` for intentional styling.

That means a component can live inside plain HTML, inside a React page, inside a server-rendered PHP view, or next to components written five years later—because everybody agrees on the DOM.

Web Components don't hand you an opinionated reactive templating engine or a global state store. That's a gap if you want an all-in-one framework, and a blessing if you'd rather choose small pieces that fit the job.

### The rest of the workbench

Before installing a package for a new requirement, check what the browser already ships:

| Need | Native capability to check first |
|---|---|
| HTTP requests & cancellation | `fetch`, `Request`, `Response`, `AbortController` |
| Live server updates | `WebSocket`, `EventSource` (Server-Sent Events) |
| Structured local storage | `IndexedDB` |
| Simple preferences | `localStorage` / `sessionStorage` |
| Offline caching & interception | Service Workers, Cache API |
| Background computation | Web Workers |
| Cross-tab / context messaging | `BroadcastChannel`, `postMessage` |
| Reactivity & metaprogramming | `Proxy`, `Reflect` |
| In-page pub/sub | `EventTarget`, `CustomEvent` |
| UI transitions | View Transition API |
| 2D/3D graphics | Canvas 2D, SVG, WebGL, WebGPU |
| Audio & video | `<audio>`, `<video>`, Web Audio API |
| Binary data & streaming | `ArrayBuffer`, Typed Arrays, Streams API |
| Routing & URLs | `<a>`, `URL`, `URLPattern`, History API |

These are primitives, not finished business logic. `fetch` won't decide your auth strategy or retry policy for an idempotent payment. `IndexedDB` won't design your schema, and its raw callback API is verbose enough that a tiny wrapper is often money well spent. Knowing what the browser already provides simply stops you from installing a 200-kilobyte abstraction when a 30-line wrapper around a native API does the job.

### Where the browser still draws the line

Calling the browser a platform doesn't mean pretending it's a full operating system.

Browsers enforce strict security boundaries. Access to local files, hardware, clipboard, and background execution is deliberately gated behind secure contexts, permissions, and user gestures. Mobile browsers aggressively suspend background tabs and can evict local storage under disk pressure. Newer APIs—like the View Transition API or WebGPU—roll out at different speeds across engines, so you still need a clear browser support policy and sensible fallbacks.

Those constraints are mostly features of a sandbox that lets users visit untrusted URLs safely. If your app needs deep filesystem access, persistent background daemons, or tight OS integration, build a native app—or, as I did on that crypto finance contract, reach for something like React Native.

For everything else that belongs on the web, the platform has grown up far faster than our habits have. In the next chapter, let's look at what development actually feels like when your source code runs directly on it.

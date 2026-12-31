# Part II: The Platform Grew Up

## Chapter 4: The Browser Is the Platform

There wasn't a single eureka moment when the web browser became an application platform. It was a slow, steady buildup over years until one day I looked around and thought: *wait, how much of what I've been installing is already here?*

Custom Elements and Shadow DOM. HTML `<template>` and `<slot>`. Constructable Stylesheets so components can share styles cleanly. Native ES modules and dynamic `import()`. `Proxy` and `Reflect`. `CustomEvent` and `EventTarget` for built-in pub/sub. Service Workers, Fetch, Promises, and `async`/`await`. IndexedDB. CSS Grid, container queries, and the View Transition API.

Stack those together on top of a runtime that already handles networking, TLS, text shaping, layout, media decoding, accessibility trees, and hardware-accelerated compositing, and something odd stands out about modern web development: the browser is an enormously capable cross-platform runtime, yet we rarely evaluate it as a platform before reaching for something on top of it.

Building directly on the browser still means using abstractions, just large standardized ones your users already have installed.

### Give the tools their due

Before questioning any layer of the stack, it helps to remember why we cheered when these tools showed up.

**jQuery, 2006.** If you built web pages in the mid-2000s, a basic DOM tweak meant branching around Internet Explorer quirks and wrestling with `XMLHttpRequest` by hand. jQuery handed us a clean selector API, event handling, DOM manipulation, and AJAX that behaved the same way across engines. Read the [jQuery team's 2006 release notes](https://blog.jquery.com/2006/10/09/jquery-102/) and you'll see how much of the job was papering over browser bugs. Today, selectors, class toggles, events, and `fetch` work consistently across modern browsers, so the original compatibility reason for jQuery is largely gone. Even [jQuery 4.0 in 2026](https://blog.jquery.com/2026/01/17/jquery-4-0-0/) trimmed away old browser workarounds that nobody needs anymore. If an existing site leans on jQuery plugins and its chaining API, leave it alone; on a new page, the browser already does the basic job.

**Module loaders and bundlers.** Once web apps outgrew a couple of scripts, keeping a stack of `<script>` tags in the right load order turned into a minefield. RequireJS solved that with a real module format and asynchronous loading; its [original design rationale](https://requirejs.org/docs/why.html) reads like a time capsule of how painful script management used to be. Now native ES modules resolve dependencies directly, and import maps let you map bare specifiers to URLs. Bundlers still earn their place for tree shaking, asset hashing, package resolution, and cutting down network waterfalls, but you no longer need one just to split code into modules.

**Bootstrap, 2011.** Bootstrap gave backend-heavy teams a clean look, sensible controls, and a grid system overnight, adding responsive layouts in version 2 and going mobile-first in version 3 (as the [project's history](https://getbootstrap.com/docs/4.0/about/history/) notes). Flexbox, Grid, container queries, and custom properties now handle layout and theming straight in CSS. Still, a layout engine isn't a design system: if you need pre-built, tested UI patterns and a shared visual language without hiring a designer, Bootstrap or something like it can still save weeks.

**Transpilers and polyfills.** For years, using modern JavaScript syntax meant breaking half your customers' browsers unless you ran everything through a compiler. Babel let teams write newer syntax while shipping ES5 to older engines, while polyfills filled in missing APIs (the [Babel docs](https://babeljs.io/docs) draw that line cleanly). Once arrow functions, classes, promises, and `async`/`await` became standard across engines, compiling plain JavaScript stopped being mandatory. Transpilers still matter for JSX, TypeScript, or legacy browser targets, and polyfills still matter for missing APIs; you just get to decide based on your actual browser list instead of compiling every file out of habit.

**CSS preprocessors.** Sass and LESS rescued large stylesheets back when CSS had no variables, no nesting, and endless copy-pasted hex codes. Sass's [variables](https://sass-lang.com/documentation/variables/) and [mixins](https://sass-lang.com/documentation/at-rules/mixin/) brought order to sprawling style systems. Native custom properties, modern selectors, native nesting, and `calc()` now cover most everyday stylesheet work, with the bonus that custom properties live in the cascade and update at runtime. They don't replace Sass's compile-time loops or rule-generating mixins, so reach for a preprocessor if you genuinely generate CSS at build time.

**AngularJS and its contemporaries.** By the early 2010s, keeping complex forms and live UI views synchronized with application data by hand produced mountains of fragile DOM code. AngularJS tackled that head-on with directives and two-way [data binding](https://docs.angularjs.org/guide/databinding). Today, standard HTML forms, DOM events, setters, and `Proxy` make modest UI updates straightforward without a framework. `Proxy` only intercepts reads and writes, though; it won't give you a rendering scheduler, dependency tracking, or component lifecycle management. On screens with heavy interconnected state, a framework's reactive model still pulls real weight.

**React, 2013.** React reframed the problem: describe the UI as a function of state, break it into components, and let the runtime reconcile updates. [Pete Hunt's 2013 post](https://legacy.reactjs.org/blog/2013/06/05/why-react.html) laid out why that model clicked, and those reasons still hold up. Meanwhile, browsers shipped Custom Elements, lifecycle callbacks, `<template>`, and Shadow DOM. Those give you portable, encapsulated components across any stack, though they don't give you React's declarative rendering, hooks, or ecosystem. Across dozens of interdependent views, React's model pays for itself; for a component updating a few DOM nodes, it's a lot of overhead.

Most of these libraries solved several problems at once. When the browser absorbs half of those problems, the old library doesn't become useless; it just changes what you're actually paying for.

### A timeline of capabilities, not obituaries

Here is a representative set of milestones. Dates for native features mark broad cross-browser interoperability as reported by the linked compatibility sources, not the day a specification was first drafted. When your own project can adopt a feature depends on your browser support policy and audience.

| Year | Milestone | What changed for developers |
|---|---|---|
| 2006 | [jQuery](https://blog.jquery.com/2006/10/09/jquery-102/) | Cross-browser DOM and AJAX work became much easier. |
| 2009 | [CSS selectors through the DOM API (`querySelector`)](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector) | Major browsers shipped native CSS selector querying, with practical adoption growing as IE6 and IE7 retired. |
| 2011 | [Bootstrap](https://getbootstrap.com/docs/4.0/about/history/) | Shared UI conventions and layout utilities became readily available. |
| 2013 | [React's public release](https://react.dev/versions) | Composable declarative views offered a new way to manage UI state. |
| 2017 | [Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Window/fetch) and [CSS Grid](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid) | Standard HTTP requests and two-dimensional layouts became interoperable. |
| 2018 | [Native ES modules](https://web-platform-dx.github.io/web-features-explorer/features/js-modules/) | Modules worked across the major engines without a custom loader. |
| 2020 | [Custom Elements registry](https://developer.mozilla.org/en-US/docs/Web/API/Window/customElements) | Standard, autonomous custom elements became a realistic cross-browser baseline. |
| 2023 | [Import maps](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script/type/importmap) and [container queries](https://web.dev/blog/baseline-digest-aug-2025) | Browsers gained more control over named module resolution and component-relative layouts. |

This is where the age of your architectural assumptions starts to matter. A sensible default in 2013 wasn't necessarily sensible in 2020, and a newly interoperable feature isn't instantly safe for every customer. Check [Web Platform Baseline](https://web.dev/baseline), the individual feature's compatibility data, and your own users' devices. Baseline distinguishes the point at which the core browsers support a feature from the later point at which it is widely available.

### Compare the job, not the syntax

A small example shows why jQuery was so attractive, and why the native option is now worth considering. Given the same button and output:

```html
<button id="hello">Say hello</button>
<p id="message" aria-live="polite"></p>
```

The jQuery implementation, using its familiar contemporary event API after the elements exist:

```js
$("#hello").on("click", () => {
  $("#message").text("Hello, world!");
});
```

The native implementation, also run after the markup is available:

```js
document.querySelector("#hello").addEventListener("click", () => {
  document.querySelector("#message").textContent = "Hello, world!";
});
```

Both update the same live region with text. The second is a few characters longer and needs no jQuery runtime. That's an easy decision on a new page with just one button. On an existing page that already runs a dozen jQuery plugins, rewriting the first example may buy you nothing at all.

Or consider the once-common need to make one part of an application import another. Given a module that formats a booking label, a RequireJS consumer might use:

```js
require(["format-booking"], function (formatBooking) {
  document.querySelector("#booking").textContent =
    formatBooking("Mabuhay Gardens");
});
```

With an ES module exporting the same function as its default export, a script loaded with `type="module"` can express the same dependency directly:

```js
import formatBooking from "./format-booking.js";

document.querySelector("#booking").textContent =
  formatBooking("Mabuhay Gardens");
```

Both do the same small job. Neither is a reason to migrate a working AMD app.

When evaluating a project, ask what the native approach misses. If it takes six extra lines to do the same job, that's one kind of trade. If it requires reinventing a reactive renderer, an accessible component suite, or a module optimizer, that's another. Always compare the full behavior you need, not just the hello-world syntax.

### Start with HTML that already works

HTML carries behavior out of the box. A `<button>` already knows how to receive focus, fire on Space and Enter, and announce itself to a screen reader. A `<form>` already handles submission, native constraint validation, and `FormData`. A `<dialog>` already handles top-layer stacking and Escape dismissal.

Watch how often modern frontend stacks throw all of that away by rendering clickable `<div>` elements and then installing three packages to rebuild keyboard focus, ARIA roles, and form state from scratch.

Start with the native element and ask what's missing:

```html
<form action="/search" method="get" role="search">
  <label for="query">Search events</label>
  <input id="query" name="q" type="search" required>
  <button>Search</button>
</form>
```

If the server responds to `/search`, that's already a working feature before a single byte of JavaScript runs. Add a small script to intercept submission and update results inline, and you get a smooth client experience with a dependable fallback underneath. Obviously a WebGL game or timeline editor requires JavaScript, yet starting from HTML semantics still saves you from rebuilding browser mechanics you already own.

### CSS grew up

I still remember when putting three boxes in a row on a webpage felt like negotiating a treaty between four browser engines using floats, negative margins, and `clearfix` hacks.

That world is gone. CSS Grid and Flexbox handle full application layouts natively. Custom properties give you live design tokens without a preprocessor. **Container queries** let a component adapt to the space it sits in instead of guessing from the viewport width:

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

The **View Transition API** can animate changes within a document using `document.startViewTransition()`. Where cross-document transitions are supported, same-origin navigations can opt in through CSS `@view-transition` without introducing a client-side router just for animation. Keep navigation functional when the effect is unsupported, and respect reduced-motion preferences.

CSS still requires discipline around naming, cascade boundaries, and shared tokens. Now the language itself gives you the tools to manage them without a compilation pipeline.

### JavaScript became a complete application language

For years, developers reached for libraries just to survive JavaScript's rough edges. Look at what's now baked straight into the language and runtime:

- **ES modules and dynamic `import()`** give you explicit dependency graphs and on-demand lazy loading with zero bundler required to execute them.
- **Promises and `async`/`await`** turned asynchronous code from nested callback pyramids into readable linear logic without a utility library.
- **`Proxy` and `Reflect`** let you intercept property reads and writes cleanly at the language level, which is the exact foundation you need if you ever want lightweight reactive state without adopting a full framework.
- **`EventTarget` and `CustomEvent`** give every browser tab a built-in publish/subscribe mechanism.

All of these are standard and broadly available, eliminating whole categories of glue code that used to be automatic installs.

### Native components, all the way down

Web Components are four APIs that fit together cleanly:

- **Custom Elements** let you register new HTML tags backed by standard JavaScript classes.
- **Shadow DOM** encapsulates internal markup and styles so a component doesn't accidentally break the rest of the page or vice versa.
- **`<template>` and `<slot>`** give you inert reusable markup and clean projection for caller-supplied content.
- **Constructable Stylesheets** (`new CSSStyleSheet()` paired with `shadowRoot.adoptedStyleSheets`) let dozens or hundreds of component instances share a single parsed stylesheet in memory instead of duplicating `<style>` tags across every shadow root.

What makes Custom Elements powerful is the boundary they create. A well-designed element speaks pure DOM to the outside world: attributes for simple config, properties and methods for rich data, custom events for notifications, slots for content, and CSS custom properties or `::part()` for intentional styling.

That means a component can live inside plain HTML, inside a React page, inside a server-rendered PHP view, or next to components written five years later because everybody agrees on the DOM.

Web Components don't hand you an opinionated reactive templating engine or a global state store. That can be an advantage if you're choosing focused pieces for a small application, or a reason to adopt a library or framework if coordinating rendering and state is a major part of the job.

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
| Property interception & metaprogramming | `Proxy`, `Reflect` (building blocks for reactivity) |
| In-page pub/sub | `EventTarget`, `CustomEvent` |
| UI transitions | View Transition API |
| 2D/3D graphics | Canvas 2D, SVG, WebGL, WebGPU |
| Audio & video | `<audio>`, `<video>`, Web Audio API |
| Binary data & streaming | `ArrayBuffer`, Typed Arrays, Streams API |
| Routing & URLs | `<a>`, `URL`, `URLPattern`, History API |

These are primitives, not finished business logic. `fetch` won't decide your auth strategy or retry policy for an idempotent payment. `IndexedDB` won't design your schema, and its raw callback API is verbose enough that a tiny wrapper is often money well spent. Knowing what the browser already provides simply stops you from installing a 200-kilobyte abstraction when a 30-line wrapper around a native API does the job.

### The browser is still your platform, even inside a framework

A React or Vue application is still a web application, and you can use modern browser features inside it one ticket at a time.

The container query example above works in a framework's component stylesheet as well as it does in a plain HTML page. If all you need is a card that rearranges itself as its available space changes, native CSS can replace a resize listener, a state variable, and a JavaScript layout helper.

Here are a few other places where the question comes up in everyday feature development:

| Within an existing React or Vue project | Native capability to consider | When the established tool may still help |
|---|---|---|
| Responsive card or panel layout | Grid, Flexbox, container queries | Shared design-system layout patterns and support for older browsers |
| Ordinary form inputs and basic validation | Semantic HTML, constraint validation, `FormData` | Complex cross-field rules, dynamic forms, localized error presentation |
| Simple HTTP request and cancellation | `fetch`, `AbortController` | App-wide caching, deduplication, retry policies, authentication integration |
| Straightforward modal | `<dialog>`, `showModal()` | A vetted design-system component with accessibility and focus behavior already integrated |
| Theme and spacing values | CSS custom properties | Existing token generation, cross-platform design-system requirements |
| Reusable widget across different applications | Standard Custom Elements and DOM contracts | Framework-specific composition, state integration, or rendering that adds value |

One rule matters when mixing the two: let the framework own the DOM it renders. Use its supported lifecycle hooks and element refs when calling an imperative browser API, and clean up resources on unmount. Don't race the framework's renderer by manually rearranging nodes it expects to manage.

### Where the browser still draws the line

Calling the browser a platform doesn't mean pretending it's a full operating system.

Browsers enforce strict security boundaries. Access to local files, hardware, clipboard, and background execution is deliberately gated behind secure contexts, permissions, and user gestures. Mobile browsers suspend background tabs quickly and can evict local storage under disk pressure. Newer APIs such as the View Transition API or WebGPU roll out at different speeds across engines, so you still need a clear browser support policy and sensible fallbacks.

Those constraints are mostly features of a sandbox that lets users visit untrusted URLs safely. If your app needs deep filesystem access, persistent background daemons, or tight OS integration, build a native app or reach for something like React Native, as I did on that crypto finance contract.

For software that belongs on the web, know what the platform can do before deciding what to layer on top of it. Next, let's look at one direct consequence of that maturity: writing source code that runs straight in the browser.

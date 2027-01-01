# Part II: The Platform Grew Up

## Chapter 4: The Browser Is the Platform

There wasn't a single eureka moment when the web browser became an application platform. It was a slow, steady buildup over years until one day I looked around and thought: *wait, how much of what I've been installing is already here?*

Custom Elements and Shadow DOM. HTML `<template>` and `<slot>`. Constructable Stylesheets so components can share styles cleanly. Native ES modules and dynamic `import()`. `Proxy` and `Reflect`. `CustomEvent` and `EventTarget` for built-in pub/sub. Service Workers, Fetch, Promises, and `async`/`await`. IndexedDB. CSS Grid, container queries, and the View Transition API.

Put all that on top of a runtime that already handles networking, TLS, text shaping, layout, media decoding, accessibility trees, and hardware-accelerated compositing, and it's strange how rarely we treat the browser as the thing we're developing for. We treat it as the thing our build output lands in.

Building directly on the browser still means using abstractions, large standardized ones your users already have installed.

### Why we installed all that stuff

Every one of these tools was a relief when it arrived. I remember.

**jQuery, 2006.** If you built web pages in the mid-2000s, a basic DOM tweak meant branching around Internet Explorer quirks and wrestling with `XMLHttpRequest` by hand. jQuery handed us a clean selector API, event handling, DOM manipulation, and AJAX that behaved the same way across engines. Read the [jQuery team's 2006 release notes](https://blog.jquery.com/2006/10/09/jquery-102/) and you'll see how much of the job was papering over browser bugs. Today, selectors, class toggles, events, and `fetch` work consistently across modern browsers, so the original compatibility reason for jQuery is largely gone. Even [jQuery 4.0 in 2026](https://blog.jquery.com/2026/01/17/jquery-4-0-0/) trimmed away old browser workarounds that nobody needs anymore. If an existing site leans on jQuery plugins and its chaining API, leave it alone; on a new page, the browser already does the basic job.

**Module loaders and bundlers.** Once web apps outgrew a couple of scripts, keeping a stack of `<script>` tags in the right load order turned into a minefield. RequireJS solved that with a real module format and asynchronous loading; its [original design rationale](https://requirejs.org/docs/why.html) reads like a time capsule of how painful script management used to be. Now native ES modules resolve dependencies directly, and import maps let you map bare specifiers to URLs. Bundlers are still worth having for tree shaking, asset hashing, package resolution, and cutting down network waterfalls, but you no longer need one just to split code into modules.

**Bootstrap, 2011.** Bootstrap gave backend-heavy teams a clean look, sensible controls, and a grid system overnight, adding responsive layouts in version 2 and going mobile-first in version 3 (as the [project's history](https://getbootstrap.com/docs/4.0/about/history/) notes). Flexbox, Grid, container queries, and custom properties now handle layout and theming straight in CSS. What Grid won't hand you is a design system, which was always half of what people wanted from Bootstrap.

**Transpilers and polyfills.** For years, using modern JavaScript syntax meant breaking half your customers' browsers unless you ran everything through a compiler. Babel let teams write newer syntax while shipping ES5 to older engines, while polyfills filled in missing APIs (the [Babel docs](https://babeljs.io/docs) draw that line cleanly). Once arrow functions, classes, promises, and `async`/`await` became standard across engines, compiling plain JavaScript stopped being mandatory. Transpilers still matter for JSX, TypeScript, or legacy browser targets, and polyfills still matter for missing APIs; you just get to decide based on your actual browser list instead of compiling every file out of habit.

**CSS preprocessors.** Sass and LESS rescued large stylesheets back when CSS had no variables, no nesting, and endless copy-pasted hex codes. Sass's [variables](https://sass-lang.com/documentation/variables/) and [mixins](https://sass-lang.com/documentation/at-rules/mixin/) helped reduce duplication and made large design systems easier to maintain. Native custom properties, modern CSS selectors, nesting and calculations can now cover many common uses without a preprocessor. Native custom properties also participate in the cascade and can change at runtime. Sass still has mixins and loops, and CSS doesn't, if generating rules is your thing.

**AngularJS and its contemporaries.** By the early 2010s, keeping complex forms and live UI views synchronized with application data by hand produced mountains of fragile DOM code. AngularJS tackled that head-on with directives and two-way [data binding](https://docs.angularjs.org/guide/databinding). Today, standard HTML forms, DOM events, setters, and `Proxy` make modest UI updates straightforward without a framework. `Proxy` only intercepts reads and writes, though; it won't give you a rendering scheduler, dependency tracking, or component lifecycle management. On screens with heavy interconnected state, a framework's reactive model still pulls real weight.

**React, 2013.** React reframed the problem: describe the UI as a function of state, break it into components, and let the runtime reconcile updates. [Pete Hunt's 2013 post](https://legacy.reactjs.org/blog/2013/06/05/why-react.html) laid out why that model clicked, and those reasons still hold up. Meanwhile, browsers shipped Custom Elements, lifecycle callbacks, `<template>`, and Shadow DOM. Those give you portable, encapsulated components across any stack, though they don't give you React's declarative rendering, hooks, or ecosystem. Across dozens of interdependent views, React's model pays for itself; for a component updating a few DOM nodes, it's a lot of overhead.

Most of these libraries did three or four jobs at once. The browser has since taken over one or two of them, and it's worth knowing which.

### A timeline of capabilities, not obituaries

Here's roughly when things landed. Dates for native features mark broad cross-browser interoperability as reported by the linked compatibility sources, not the day a specification was first written. An individual project's adoption date depends on its browser support policy and audience.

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

So check the date on your assumptions. Then, before you ship something shiny, check that your customers have it. Check [Web Platform Baseline](https://web.dev/baseline), the individual feature's compatibility data, and your own users' devices. Baseline distinguishes the point at which the core browsers support a feature from the later point at which it is widely available.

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

Both update the same live region with text. The second is a few characters longer and needs no jQuery runtime. That's an easy decision on a new page with just one button.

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

When evaluating a project, I like to ask what the native approach misses. If it takes six extra lines to do the same job, that's one kind of trade. If it requires reinventing a reactive renderer, an accessible component suite or a module optimizer, that's quite another. Six extra lines I can live with. A homemade renderer I can't.

### Start with HTML that already works

HTML carries behavior out of the box. A `<button>` already knows how to receive focus, fire on Space and Enter, and announce itself to a screen reader. A `<form>` already handles submission, native constraint validation, and `FormData`. A `<dialog>` already handles top-layer stacking and Escape dismissal.

And then we render a clickable `<div>` and install three packages to teach it to be a button.

Start with the native element and ask what's missing:

```html
<form action="/search" method="get" role="search">
  <label for="query">Search events</label>
  <input id="query" name="q" type="search" required>
  <button>Search</button>
</form>
```

If the server responds to `/search`, that's already a working feature before a single byte of JavaScript runs. Add a small script to intercept submission and update results inline, and you get a smooth client experience with a dependable fallback underneath. Not every app can work without JavaScript (a WebGL game or timeline editor obviously needs it), yet starting from HTML semantics saves you from reinventing browser mechanics you already own.

### CSS got good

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

You can still make a mess of CSS. You just don't need a compiler to clean it up anymore.

### JavaScript became a complete application language

For years we reached for libraries just to survive JavaScript's rough edges. Most of the sharp ones have been filed down. ES modules and dynamic `import()` give you real dependency graphs and lazy loading with no bundler needed to run them. `async`/`await` retired the callback pyramid. `Proxy` and `Reflect` let you intercept reads and writes, which is most of what you need if you ever want lightweight reactive state. And `EventTarget` means publish/subscribe has been sitting in your browser tab the whole time.

### Native components, all the way down

Web Components aren't a single API; they're four pieces that fit together cleanly:

- **Custom Elements** let you register new HTML tags backed by standard JavaScript classes.
- **Shadow DOM** encapsulates internal markup and styles so a component doesn't accidentally break the rest of the page or vice versa.
- **`<template>` and `<slot>`** give you inert reusable markup and clean projection for caller-supplied content.
- **Constructable Stylesheets** (`new CSSStyleSheet()` paired with `shadowRoot.adoptedStyleSheets`) let dozens or hundreds of component instances share a single parsed stylesheet in memory instead of duplicating `<style>` tags across every shadow root.

What makes Custom Elements powerful is the boundary they create. A well-designed element speaks pure DOM to the outside world: attributes for simple config, properties and methods for rich data, custom events for notifications, slots for content, and CSS custom properties or `::part()` for intentional styling.

That means a component can live inside plain HTML, inside a React page, inside a server-rendered PHP view, or next to components written five years later because everybody agrees on the DOM.

What they don't give you is reactive templating or a state store. If keeping rendering and state in sync is most of your job, that matters.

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

Nothing requires you to stop using the technology your team already knows just because the browser has picked up new capabilities. The container query example above works in a framework's component stylesheet as well as it does in a plain HTML page. If all you need is a card that rearranges itself as its available space changes, native CSS may remove the need for a resize listener, a state variable, and a JavaScript layout helper. The framework can continue doing the work it does well.

The same goes for other everyday chores. A basic form can lean on constraint validation and `FormData`. A simple modal is what `<dialog>` is for, though if your design system already has a good accessible one, use that. Theme values fit nicely in custom properties.

One rule matters when mixing the two: let the framework own the DOM it renders. Use its supported lifecycle and element-reference mechanisms to invoke an imperative browser API when needed, and clean up resources when components disappear. Don't race the framework's renderer by manually rearranging nodes it expects to manage.

### Where the browser still draws the line

The browser is not an operating system, and it will remind you.

Browsers enforce strict security boundaries. Access to local files, hardware, clipboard, and background execution is deliberately gated behind secure contexts, permissions, and user gestures. Mobile browsers aggressively suspend background tabs and can evict local storage under disk pressure. Newer APIs (like the View Transition API or WebGPU) roll out at different speeds across engines, so you still need a clear browser support policy and sensible fallbacks.

Those constraints are mostly features of a sandbox that lets users visit untrusted URLs safely. If your app needs deep filesystem access, persistent background daemons, or tight OS integration, build a native app or reach for something like React Native, as I did on that crypto finance contract.

For everything that does belong on the web, one of the nicest consequences of all this is that the code you write can simply run.

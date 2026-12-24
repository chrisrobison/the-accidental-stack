# Part II: The Platform Grew Up

## Chapter 4: The Browser Is the Platform

There wasn't a single eureka moment when the web browser became a real application platform. It was a slow, steady buildup over years until one day I looked around and thought: *wait, how much of what I've been installing is already here?*

Custom Elements and Shadow DOM. HTML `<template>` and `<slot>`. Constructable Stylesheets so components can share styles cleanly. Native ES modules and dynamic `import()`. `Proxy` and `Reflect`. `CustomEvent` and `EventTarget` for built-in pub/sub. Service Workers, Fetch, Promises, and `async`/`await`. IndexedDB. CSS Grid, container queries, and the View Transition API.

Stack those together on top of a runtime that already handles networking, TLS, text shaping, layout, media decoding, accessibility trees, and hardware-accelerated compositing, and something odd stands out about modern web development: the browser is an enormously capable cross-platform runtime, yet we rarely assess it as a development platform in its own right.

Building directly on the browser isn't coding without abstractions. It's using the massive, standardized abstraction your users already have installed.

### Give the tools their due

To understand why a team might reconsider its stack, it helps to remember why those tools were so welcome in the first place.

**jQuery, 2006.** A simple operation on a page could require different code for different browser engines. jQuery gave us a concise selector-based API, event handling, DOM manipulation and AJAX behind a common interface. The [jQuery team's 2006 release notes](https://blog.jquery.com/2006/10/09/jquery-102/) make cross-browser fixes a priority, because they were a priority for working developers. Today, selectors, class manipulation, events and network requests have standardized interfaces across modern browser engines. For ordinary DOM work, the original reason to install a compatibility layer is often gone. For a site built around jQuery plugins, its familiar chaining API and existing integrations may still justify the dependency. In fact, [jQuery 4.0's release in 2026](https://blog.jquery.com/2026/01/17/jquery-4-0-0/) illustrates a library itself adapting as old browser workarounds cease to be needed.

**Module loaders and bundlers.** As pages became applications, managing dependencies through a list of script tags became painful. RequireJS introduced a practical module-loading system that also addressed dependency order and asynchronous loading. Its [original design rationale](https://requirejs.org/docs/why.html) explains why developers wanted both discrete source files and efficient production delivery. Browser-native ES modules now resolve dependencies directly, and import maps let a page map named imports to URLs. A bundler remains useful for tree shaking, asset hashing, package resolution and optimizing delivery; it no longer has to be the price of entry for writing modules.

**Bootstrap, 2011.** The CSS framework gave teams a ready-made visual language, reusable controls and consistent page structure. Its second release added responsive support and its third made mobile-first responsiveness the default, as the [project's history](https://getbootstrap.com/docs/4.0/about/history/) recounts. Today, Flexbox, Grid, container queries and custom properties can solve many layout and theming problems directly. A layout engine doesn't provide a design system, though. If you need a well-tested set of UI patterns and a shared visual language, Bootstrap or a similar library can still save substantial effort.

**Transpilers and polyfills.** Writing JavaScript for different generations of browsers once meant choosing between the language features you wanted and the syntax your customers' browsers understood. Babel gave teams a way to use newer syntax while targeting older engines; polyfills supplied missing APIs where a faithful implementation was possible. The [Babel documentation](https://babeljs.io/docs) distinguishes those two jobs. As arrow functions, classes, promises, and asynchronous functions became interoperable, projects targeting supported browsers could use them directly. Transpilation remains useful for older targets, JSX, TypeScript and other source transformations. A polyfill remains useful for a capability missing in a supported browser. The important change is that you can make that decision for your actual target list instead of assuming every line of JavaScript needs translating.

**CSS preprocessors.** Sass and LESS brought structure to stylesheets when CSS lacked convenient variable declaration and nesting. Sass's [variables](https://sass-lang.com/documentation/variables/) and [mixins](https://sass-lang.com/documentation/at-rules/mixin/) helped reduce duplication and made large design systems easier to maintain. Native custom properties, modern CSS selectors, nesting and calculations can now cover many common uses without a preprocessor. Native custom properties also participate in the cascade and can change at runtime. They are not the same as Sass's compile-time variables, mixins or loops; those tools remain valuable if you need to generate rules or share sophisticated compile-time logic.

**AngularJS and its contemporaries.** In the early 2010s, keeping application data and a complex DOM synchronized required a lot of bookkeeping. AngularJS made synchronization declarative through directives and model binding. Its [data-binding guide](https://docs.angularjs.org/guide/databinding) describes a model that stays in step with its view. Modern HTML forms, events, property setters, and `Proxy` can make narrow synchronization tasks straightforward; a couple of listeners may be all a small screen needs. But `Proxy` is an interception mechanism, not a complete reactive system. It gives you no automatic rendering scheduler, dependency tracking or lifecycle management. A team with intricate forms and shared reactive state may prefer a framework's tested model.

**React, 2013.** React took a different approach: describe views as a function of data, compose them from components, and let the runtime handle the updates. [Pete Hunt's original explanation](https://legacy.reactjs.org/blog/2013/06/05/why-react.html) described many of the advantages that still make React attractive. The native browser now has a standard component boundary in Custom Elements, its own lifecycle callbacks, templates and style encapsulation through Shadow DOM. Those are useful foundations for UI reuse across different stacks. They do not implement React's declarative render model, reconciliation, hooks, or broader ecosystem. For an application with many interacting views, that abstraction can deliver substantial value. For a small component that updates a few DOM nodes, it might be unnecessary.

Notice the pattern. A library often solved several different problems at once. As the platform solves some of those problems directly, it changes the bargain. It doesn't make the whole library obsolete. The interesting work is identifying which benefits still matter to your application.

### A timeline of capabilities, not obituaries

Here is a representative set of milestones. Dates for native features mark broad cross-browser interoperability as reported by the linked compatibility sources, not the day a specification was first written. An individual project's adoption date depends on its browser support policy and audience.

| Year | Milestone | What changed for developers |
|---|---|---|
| 2006 | [jQuery](https://blog.jquery.com/2006/10/09/jquery-102/) | Cross-browser DOM and AJAX work became much easier. |
| 2011 | [Bootstrap](https://getbootstrap.com/docs/4.0/about/history/) | Shared UI conventions and layout utilities became readily available. |
| 2013 | [React's public release](https://react.dev/versions) | Composable declarative views offered a new way to manage UI state. |
| 2015 | [CSS selectors through the DOM API](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector) | A familiar selection task no longer needed a library in modern browsers. |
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

These are alternatives for the same small job, with each using its own module format. They are not an argument that every existing AMD app should be migrated, or that a production bundle is never worth building.

When evaluating a real project, I like to ask what the native approach misses. If it takes six extra lines to do the same job, that's one kind of trade. If it requires reinventing a reactive renderer, an accessible component suite or a module optimizer, that's quite another. The comparison has to include the behaviors the framework actually provides.

### Start with HTML that already works

HTML carries real behavior out of the box. A `<button>` already knows how to receive focus, fire on Space and Enter, and announce itself to a screen reader. A `<form>` already handles submission, native constraint validation, and `FormData`. A `<dialog>` already handles top-layer stacking and Escape dismissal.

Watch how often modern frontend stacks throw all of that away by rendering clickable `<div>` elements and then installing three packages to rebuild keyboard focus, ARIA roles, and form state from scratch.

Start with the native element and ask what's actually missing:

```html
<form action="/search" method="get" role="search">
  <label for="query">Search events</label>
  <input id="query" name="q" type="search" required>
  <button>Search</button>
</form>
```

If the server responds to `/search`, that's already a working feature before a single byte of JavaScript runs. Add a small script to intercept submission and update results inline, and you get a smooth client experience with a rock-solid fallback underneath. Not every app can work without JavaScript (a WebGL game or timeline editor obviously needs it), yet starting from real HTML semantics saves you from reinventing browser mechanics you already own.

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

The **View Transition API** can animate changes within a document using `document.startViewTransition()`. Where cross-document transitions are supported, same-origin navigations can opt in through CSS `@view-transition` without introducing a client-side router just for animation. Keep navigation functional when the effect is unsupported, and respect reduced-motion preferences.

CSS still requires discipline. Naming, cascade boundaries, and shared tokens matter. The difference is that the language itself now gives you the tools to manage them without a compilation pipeline.

### JavaScript became a complete application language

For years, developers reached for libraries just to survive JavaScript's rough edges. Look at what's now baked straight into the language and runtime:

- **ES modules and dynamic `import()`** give you explicit dependency graphs and on-demand lazy loading with zero bundler required to execute them.
- **Promises and `async`/`await`** turned asynchronous code from nested callback pyramids into readable linear logic without a utility library.
- **`Proxy` and `Reflect`** let you intercept property reads and writes cleanly at the language level, which is the exact foundation you need if you ever want lightweight reactive state without adopting a full framework.
- **`EventTarget` and `CustomEvent`** give every browser tab a built-in publish/subscribe mechanism.

These are standardized language and Web APIs, broadly available in modern browsers. They can eliminate categories of glue code that used to be automatic installs; verify the specific features against the browsers your application supports.

### Native components, all the way down

Web Components aren't a single API; they're four pieces that fit together cleanly:

- **Custom Elements** let you register new HTML tags backed by standard JavaScript classes.
- **Shadow DOM** encapsulates internal markup and styles so a component doesn't accidentally break the rest of the page or vice versa.
- **`<template>` and `<slot>`** give you inert reusable markup and clean projection for caller-supplied content.
- **Constructable Stylesheets** (`new CSSStyleSheet()` paired with `shadowRoot.adoptedStyleSheets`) let dozens or hundreds of component instances share a single parsed stylesheet in memory instead of duplicating `<style>` tags across every shadow root.

What makes Custom Elements genuinely powerful is the boundary they create. A well-designed element speaks pure DOM to the outside world: attributes for simple config, properties and methods for rich data, custom events for notifications, slots for content, and CSS custom properties or `::part()` for intentional styling.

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

A React application is still a web application. So is a Vue application. Nothing requires you to stop using the technology your team already knows just because the browser has picked up new capabilities.

The container query example above works in a framework's component stylesheet as well as it does in a plain HTML page. If all you need is a card that rearranges itself as its available space changes, native CSS may remove the need for a resize listener, a state variable, and a JavaScript layout helper. The framework can continue doing the work it does well.

Here are a few other places where the question comes up in everyday feature development:

| Within an existing React or Vue project | Native capability to consider | When the established tool may still help |
|---|---|---|
| Responsive card or panel layout | Grid, Flexbox, container queries | Shared design-system layout patterns and support for older browsers |
| Ordinary form inputs and basic validation | Semantic HTML, constraint validation, `FormData` | Complex cross-field rules, dynamic forms, localized error presentation |
| Simple HTTP request and cancellation | `fetch`, `AbortController` | App-wide caching, deduplication, retry policies, authentication integration |
| Straightforward modal | `<dialog>`, `showModal()` | A vetted design-system component with accessibility and focus behavior already integrated |
| Theme and spacing values | CSS custom properties | Existing token generation, cross-platform design-system requirements |
| Reusable widget across different applications | Standard Custom Elements and DOM contracts | Framework-specific composition, state integration, or rendering that adds real value |

The native APIs in that table don't replace every feature of the established tools; they give you alternatives for the specific jobs they cover. Keep your team's conventions and check behavior on the browsers you support. An existing, well-tested dialog component may be the better option, especially if replacing it would create extra accessibility work. Using native markup and CSS within the dialog could still be an improvement.

There's one particularly important boundary: let the framework own the DOM it renders. Use its supported lifecycle and element-reference mechanisms to invoke an imperative browser API when needed, and clean up resources when components disappear. Don't race the framework's renderer by manually rearranging nodes it expects to manage.

The point isn't to convert your React application into something that looks suspiciously like a second framework. It's to take advantage of the platform underneath the one you already have. For a new feature, that might mean fewer lines, fewer dependencies, or simply a more direct way to express what the feature does.

You can reconsider those choices individually, without reopening the company's decision to use React or Vue.

### Where the browser still draws the line

Calling the browser a platform doesn't mean pretending it's a full operating system.

Browsers enforce strict security boundaries. Access to local files, hardware, clipboard, and background execution is deliberately gated behind secure contexts, permissions, and user gestures. Mobile browsers aggressively suspend background tabs and can evict local storage under disk pressure. Newer APIs (like the View Transition API or WebGPU) roll out at different speeds across engines, so you still need a clear browser support policy and sensible fallbacks.

Those constraints are mostly features of a sandbox that lets users visit untrusted URLs safely. If your app needs deep filesystem access, persistent background daemons, or tight OS integration, build a native app or reach for something like React Native, as I did on that crypto finance contract.

For the software that belongs on the web, it is worth knowing what the platform can do before choosing what to put on top of it. In the next chapter, let's look at one consequence of that maturity: development with source code that runs directly on the browser.

## Chapter 13: AI and the End of One-Size-Fits-All Software

AI coding tools have messed with the old build-or-install math. The models don't write flawless code, but drafting and iterating on a small module takes me a fraction of the time it used to. I still have to read it, test it, secure it, and own it.

### The new build-vs-buy math

Think about the middle tier of UI and utility code: a timeline scrubber for a tool like Qew Studio, a keyboard-accessible filter bar like the Venue Bookings screen in Chapter 11, or a focused Canvas chart that only needs two plot types.

Five years ago, writing that against raw Canvas, SVG, or DOM APIs meant burning days on boilerplate and edge cases, so you imported a heavy general-purpose library and lived with its conventions forever. Today, you can spell out the contract and edge cases, have a coding assistant draft a hundred-line browser-native module along with Node unit tests, read every line yourself, and tighten it until it does only what your app needs. That only holds if the generated module actually covers the real edge cases; a sloppy custom widget is still worse than a tested library. Still, everyday UI work no longer forces a choice between three weeks of manual grind and a 50-kilobyte dependency.

### The trap: industrial-speed over-engineering

The same tools will also bury you.

Coding models trained on a decade of modern web repos have internalized every heavy default in the industry. Ask an assistant to *"build a booking dashboard"* without constraints, and it will happily scaffold a framework, a bundler, three state libraries, a component kit, and six layers of service-factory boilerplate in forty-five seconds.

When I work with coding assistants, I write the architectural boundaries into the prompt upfront:

```text
Build the bookings filter in plain HTML, CSS, and ES modules.
Keep filtering and validation logic out of the DOM layer.
Use native form controls and textContent for untrusted strings.
Do not add any runtime dependency unless you first justify what gap it closes.
Include Node unit tests for empty, invalid, and stale-response cases.
```

That short spec doesn't forbid libraries; it just forces the tool to justify the weight before installing anything.

### Work in small diffs and use AI to delete code

A model can dump a thousand lines into your repo in ten seconds. Reading and verifying a thousand lines still takes human focus. Ask for small, coherent units: define one contract, write one module, run the tests, read every line, then move on.

My favorite use runs the other way: **deletion**. Ask it to audit a dependency tree for packages replaceable by native browser APIs, strip redundant wrapper layers, simplify a tangled module, or write characterization tests so you can safely rip out an old library. Removing 400 lines of glue code is some of the best work an assistant can do.

### From bloated Swiss-army SaaS to tailored views

What really gets me going, far more than faster autocomplete, is what this does to big software.

Software spent decades forcing wildly different users into giant, one-size-fits-all SaaS products because building custom interfaces was too expensive. Everyone paid for 200 features they didn't touch and spent hours clicking through menus designed for somebody else's job.

Think about a live music venue backed by a clean, authoritative API like Backstage:
- The **booker** cares about open dates, holds, offers, and pending contracts.
- The **sound engineer** cares about stage plots, input lists, load-in times, and gear notes.
- **Door staff** just want a dead-simple ticket scan and a `<door-counter>` that works in a dark hallway on flaky Wi-Fi.
- The **house manager** wants live capacity, show timing, and immediate exceptions.

These four people do completely different jobs. Putting all of them into one crowded dashboard only made sense when each new screen cost weeks of frontend engineering.

When authoritative rules and permissions live cleanly on the backend, and UI pieces are small, composable browser-native modules, AI makes building and refining focused, role-specific interfaces cheap. Instead of one bloated Swiss-army app nobody loves, you ship small, sharp tools shaped around the person using them.

That only works if your backend contracts and permissions are sound. A tailored or AI-assisted view must never invent an authorization rule the server doesn't enforce.

### Standards are an AI superpower too

In my experience, coding assistants often have an easier time working with well-established browser APIs than with a framework whose conventions have shifted between releases.

HTML, CSS, DOM events, Fetch, ES modules, and SQL have decades of clean, stable documentation and don't break their core idioms every eighteen months. Contrast that with framework APIs where the model mixes up React 17 patterns, React 19 hooks, Next.js Pages Router, and App Router in the same file. Boring, stable interfaces are good for the next engineer and apparently good for the robot too.

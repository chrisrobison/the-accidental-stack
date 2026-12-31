## Chapter 13: AI and the End of One-Size-Fits-All Software

For most of my career, pulling in a massive third-party library for a tiny feature was a rational financial trade. Even if you only needed five percent of a library, installing it took thirty seconds, while paying an engineer to build, debug, and test a narrow custom replacement could eat a week.

AI coding tools shift that equation. Models don't produce flawless code, and reviewing, verifying, and maintaining whatever lands in the repo is still on us. What has changed is the upfront cost of drafting and testing a small, purpose-built module.

### The new build-vs-buy math

Think about the middle tier of UI and utility code: a timeline scrubber for a tool like Qew Studio, a keyboard-accessible filter bar like the Venue Bookings screen in Chapter 11, or a focused Canvas chart that only needs two plot types.

Five years ago, writing that against raw Canvas, SVG, or DOM APIs meant burning days on boilerplate and edge cases, so you imported a heavy general-purpose library and lived with its conventions forever. Today, you can spell out the contract and edge cases, have a coding assistant draft a hundred-line browser-native module along with Node unit tests, read every line yourself, and tighten it until it does only what your app needs. That only holds if the generated module actually covers the real edge cases; a sloppy custom widget is still worse than a tested library. Still, everyday UI work no longer forces a choice between three weeks of manual grind and a 50-kilobyte dependency.

### The trap: industrial-speed over-engineering

The flip side is already flooding production repos. Coding models trained on a decade of modern web projects have absorbed every heavy default in the industry. Ask an assistant to *"build a booking dashboard"* without constraints, and it will happily scaffold a framework, a bundler, three state libraries, a component kit, and six layers of service-factory boilerplate in forty-five seconds. You can now generate unnecessary architecture far faster than anyone on the team can read or maintain it.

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

A model can dump a thousand lines into a repo in ten seconds, while reading and verifying a thousand lines still takes human concentration. Ask for small, coherent pieces: define one contract, write one module, run the tests, read every line, then move on.

Pointing AI in the opposite direction is just as useful and still underused: **deletion**. Have it audit a dependency tree for packages replaceable by native browser APIs, strip redundant wrapper layers, simplify a tangled module, or write characterization tests so you can rip out an old library safely. Deleting 400 lines of glue code is some of the best work an assistant can do.

### From bloated Swiss-army SaaS to tailored views

A bigger change is underway beyond faster coding. Software spent decades cramming very different users into giant, one-size-fits-all SaaS apps because building separate interfaces was too expensive. Everyone paid for 200 features they ignored and clicked through menus designed for somebody else's job.

Look at a live music venue backed by an API like Backstage:
- The **booker** cares about open dates, holds, offers, and pending contracts.
- The **sound engineer** cares about stage plots, input lists, load-in times, and gear notes.
- **Door staff** want a fast ticket scan and a `<door-counter>` that survives a dark hallway and flaky Wi-Fi.
- The **house manager** wants live capacity, show timing, and immediate exceptions.

Those four people do completely different jobs. Putting all of them into one crowded dashboard only made sense when each new screen cost weeks of frontend engineering. Once authoritative rules and permissions live on the backend and UI pieces are small browser-native modules, AI makes building and refining focused, role-specific interfaces cheap. Instead of one Swiss-army app nobody loves, you can ship small, sharp tools shaped around the person using them, as long as the server stays the sole authority on permissions and data integrity.

### Standards are an AI advantage too

Stable contracts also pay off with coding assistants. In practice, models handle standard browser APIs far more reliably than frameworks whose idioms shift every couple of years.

HTML, CSS, DOM events, Fetch, ES modules, and SQL have decades of consistent documentation and don't rewrite their core patterns every eighteen months. Contrast that with framework code where an assistant mixes React 17 habits, React 19 hooks, Next.js Pages Router, and App Router in the same file. Stable interfaces help both the next engineer and the tools working alongside them.

Writing code is cheaper now. Deciding what belongs in the system, verifying edge cases, protecting user data, and keeping the software running five years from now are still our job.

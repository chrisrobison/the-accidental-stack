## Chapter 13: AI and the End of One-Size-Fits-All Software

For most of my career, pulling in a massive third-party library for a tiny feature was a rational financial trade. Even if you only needed five percent of a library, installing it took thirty seconds, while paying an engineer to build, debug, and test a narrow custom replacement could eat a week.

AI coding tools can change that equation.

Models still don't spit out flawless code. What's changed in my work is that drafting and iterating on a focused module can take far less time. Reviewing it, verifying its behavior, handling security and preserving its long-term ownership remain our responsibilities. AI can help maintain dependencies too, so the decision still comes down to total cost.

### The new build-vs-buy math

Suppose you need a bespoke interactive chart, a small timeline scrubber, or a clean keyboard-accessible filter bar.

Five years ago, writing it from scratch against raw Canvas, SVG, or DOM APIs meant burning days on boilerplate and edge cases, so you imported a heavy general-purpose library and accepted its conventions forever.

Today, you can spec the exact contract, constraints, and edge cases, have a coding assistant draft a 100-line browser-native module alongside targeted unit tests, inspect every line yourself, and tighten it until it does *only* what your application actually needs. You might end up owning a hundred lines of readable code instead of importing a large abstraction. If the generated module fails to cover important edge cases that a tested library already handles, that bargain can disappear quickly.

That doesn't mean rolling your own crypto, compilers, or databases. The boundaries from Chapter 2 haven't budged. It means the middle ground of everyday UI and utility code no longer forces you into a false choice between three weeks of manual grind and a bloated dependency tree.

### The trap: industrial-speed over-engineering

There is a flip side, and it's already flooding production repos everywhere.

Coding models trained on a decade of modern web repos have internalized every heavy default in the industry. Ask an assistant to *"build a booking dashboard"* without constraints, and it will happily scaffold a framework, a bundler, three state libraries, a component kit, and six layers of service-factory boilerplate in forty-five seconds.

AI lets you generate unnecessary architecture far faster than you can understand or maintain it.

When I work with coding assistants, I spell out the architectural boundaries upfront:

```text
Build the bookings filter in plain HTML, CSS, and ES modules.
Keep filtering and validation logic out of the DOM layer.
Use native form controls and textContent for untrusted strings.
Do not add any runtime dependency unless you first justify what gap it closes.
Include Node unit tests for empty, invalid, and stale-response cases.
```

That short spec doesn't ban libraries outright. It forces the tool to justify weight before adding it.

### Work in small diffs and use AI to delete code

A model can dump a thousand lines into your repo in ten seconds. Reading and verifying a thousand lines still takes human focus. Ask for small, coherent units: define one contract, write one module, run the tests, read every line, then move on.

Pointing AI in the *opposite* direction is just as valuable and wildly underused: **deletion**. Ask it to audit a dependency tree for packages replaceable by native browser APIs, strip redundant wrapper layers, simplify a tangled module, or write characterization tests so you can safely rip out an old library. Removing 400 lines of glue code is one of the best outputs an AI assistant can produce.

### From bloated Swiss-army SaaS to tailored views

There is a bigger shift coming too, and it excites me more than faster autocomplete.

Software spent decades forcing wildly different users into giant, one-size-fits-all SaaS products because building custom interfaces was too expensive. Everyone paid for 200 features they didn't touch and spent hours clicking through menus designed for somebody else's job.

Think about a live music venue backed by a clean, authoritative API like Backstage:
- The **booker** cares about open dates, holds, offers, and pending contracts.
- The **sound engineer** cares about stage plots, input lists, load-in times, and gear notes.
- **Door staff** just want a dead-simple ticket scan and a `<door-counter>` that works in a dark hallway on flaky Wi-Fi.
- The **house manager** wants live capacity, show timing, and immediate exceptions.

These four people do completely different jobs. Why on earth are we cramming all of them into the same sprawling dashboard?

When authoritative rules and permissions live cleanly on the backend, and UI pieces are small, composable browser-native modules, AI makes building and refining focused, role-specific interfaces genuinely cheap. Instead of one bloated Swiss-army app nobody loves, you ship small, sharp tools shaped around the actual person using them.

That only works if your backend contracts and permissions are rock-solid. A tailored or AI-assisted view must never invent an authorization rule the server doesn't enforce.

### Standards are an AI superpower too

Here's another reason to favor stable contracts: in my experience, coding assistants often have an easier time working with well-established browser APIs than with a framework whose conventions have shifted between releases.

HTML, CSS, DOM events, Fetch, ES modules, and SQL have decades of clean, stable documentation and don't break their core idioms every eighteen months. Contrast that with framework APIs where the model mixes up React 17 patterns, React 19 hooks, Next.js Pages Router, and App Router in the same file. Building on stable, documented interfaces can help both the next human engineer and the AI tools helping you maintain the code. That doesn't guarantee either will get it right. Pin the context and verify the result.

AI changes the speed of writing code. It doesn't change who is on the hook for choosing the right problem, protecting user data, verifying edge cases, and keeping the system alive five years from now. That part is still ours.

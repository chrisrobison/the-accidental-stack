## Chapter 9: Complexity on Demand

For reversible decisions, the best time to introduce an abstraction is often when you can name the pain it will relieve.

Before that, you're guessing. When two screens need the same calculation, or the DOM stutters under real data, or three tabs have to agree with each other, you can stop guessing.

So start simple and make the requirements drag new structure out of you.

### Growing an app in five stages

Take a venue booking system growing from a quick tool into a multi-venue platform:

1. **Public inquiry form.** Standard HTML form, one backend endpoint that validates and stores the inquiry, and a confirmation response. Ships in an afternoon, works everywhere, zero frontend stack.
2. **Staff inquiry list.** The office needs to see incoming inquiries and filter them. Add a page backed by a JSON endpoint, keep API fetching and validation in a plain service module, and extract a component only once a UI unit is reused or gets messy.
3. **Full booking workflow.** Inquiries turn into confirmed bookings, calendars, and settlement sheets. Now durable domain modules are worth the trouble: clear state ownership, server-authoritative records, and a lightweight event bus so calendar, list, and summary views stay in sync after saves.
4. **Live multi-device coordination.** Box office, door staff, and production managers are all looking at the same show on different devices. Add Server-Sent Events or WebSockets where live freshness matters, protect writes against stale revisions and duplicate submissions, and handle flaky venue Wi-Fi gracefully.
5. **Multi-venue SaaS.** Multiple venues want their own accounts on the system. If multi-tenancy was on the roadmap from day one, tenant isolation, permissions, backups, and migrations belong in the foundation right from stage one (just as we discussed in Chapter 3). If it emerged later, pause and redesign those boundaries deliberately before onboarding a second customer.

### When simplicity reaches its limits

During my years in ad tech, Mediaplex built its reputation serving text ads, and it did that exceptionally well. Using Apache, `mod_plsql`, and some rather clever networking and content-switching tricks, we could serve more than a billion advertisements a day. The reporting requirements were straightforward: impressions and clickthroughs.

Then came rich media.

Suddenly, an advertisement wasn't just a piece of text and a destination URL. It was a little web application with images, video, animation, and interactive elements. We needed to measure expansions, video completions, interactions, and other events that didn't fit neatly into our existing reporting model.

Initially, the company tried to shoehorn these new requirements into its existing infrastructure. That raised an uncomfortable number of questions. Where do the creative assets live? How does an advertisement expand beyond its iframe? Where do all those additional metrics get reported? How do we collect them without interrupting the user experience?

Our wonderfully simple architecture had encountered a more complicated problem.

Those first attempts came before I got there, and they were the reason I was hired. The company was blowing past campaign deadlines trying to get everything working. Naturally, they had picked the most difficult format for their first go: an expanding video creative served from within an iframe. Within 24 hours of arriving, I had something working that kept the client happy and addressed the deadline. I used a browser quirk of the time to break out of the iframe, so I could resize it from its containing parent.

That solution was abusing an overlooked security hole, so we later replaced it with proper cross-origin communication between the iframe and its parent using `postMessage`.

Fixing that one creative was only the start. So we added complexity.

We built a dedicated Node.js reporting service whose job was to accept metrics from rich media advertisements. We introduced CDNs and edge caching to distribute creative assets. We developed a client-side JavaScript library that handled reporting automatically and asynchronously, keeping that work out of the critical path of the advertisement itself.

Mediaplex taught me that architectures must evolve when the nature of the problem changes. The simple one had served us beautifully, at enormous scale, right up until we asked it to do a different job.

### Deleting code is part of the job

It works backwards too.

When two components drift close enough that maintaining both hurts, collapse them into one. When a native browser feature (like `<dialog>`, container queries, or `structuredClone`) reaches your supported browsers, rip out the polyfill or custom utility it replaces. When an experiment gets shelved, delete its scaffolding instead of leaving dead abstractions behind "just in case."

Deleting code makes a lousy sprint demo. Nobody throws a party for the dependency you didn't upgrade or the bug that couldn't happen because the layer no longer exists. Yet over a five-year codebase, aggressive pruning is what keeps small teams moving at small-team speed.

### Profile before you "optimize"

Skipping a framework doesn't magically make your app fast. You can write sluggish, janky vanilla JavaScript just as easily as sluggish React: rebuilding large DOM subtrees on every keystroke, kicking off waterfalls of sequential `fetch` calls, blocking the main thread with heavy math, or hammering `localStorage` inside a tight loop.

Open the profiler and fix what it shows you. If updates are janky, patch the text nodes that changed instead of blowing away `innerHTML` for the whole container. If the list is enormous, paginate it or window it; nobody is reading 10,000 rows at once. Push heavy math into a Web Worker. If loading is slow, the Network tab will usually show you a sad little staircase of requests that could have run in parallel.

And if a library fixes a gnarly rendering bottleneck better than your hand-rolled code, use the library. Users only care that the screen keeps up.

### Server rendering is often the cleanest choice

Nothing about browser-native development forces you to render every page in client-side JavaScript.

If you're building content pages, public event listings, docs, or mostly form-driven admin screens, rendering clean HTML on the server and sprinkling in small browser modules or custom elements where interactivity pays off is hard to beat. Links work natively, the server can send usable HTML without waiting for client rendering, and you avoid many state serialization, client routing, and hydration complications.

Save rich client-side runtimes for screens that behave like interactive applications: editors, live consoles, games, offline-capable tools. Mixing server-rendered HTML with client-side Web Components is one useful way to combine the two halves of the web.

### What about a fifty-developer team?

The fair pushback to lightweight stacks is always scale: two engineers can stay aligned over coffee, while fifty engineers need guardrails or you end up with fifty incompatible mini-frameworks inside one repo.

That's completely true. Where teams get tripped up is assuming an all-in-one frontend framework is the *only* guardrail that works.

Large teams stay coherent through **clear boundaries and boring shared agreements**: documented component and API contracts, a small shared design-token stylesheet, automated linting and browser regression tests, a handful of reference component patterns, and clear code ownership. A framework can bundle some of those habits for you, and for some large orgs, that trade is worth every byte. It just can't draw clean boundaries for you.

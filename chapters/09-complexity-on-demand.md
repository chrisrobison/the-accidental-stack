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

Then rich media arrived, and an advertisement was no longer a piece of text and a destination URL. It was a small web application with images, video, animation, and interactive controls. Clients wanted us to measure expansions, video completions, and user interactions that didn't fit our existing reporting model. Initially, the company tried to shoehorn those requirements into its existing infrastructure, which raised an uncomfortable set of questions: where do the creative assets live, how does an ad expand beyond its iframe, and how do you report all those extra events without stalling the page?

Those first attempts happened before I joined, and they were the reason I was hired. The company was blowing past campaign deadlines trying to get its first rich-media format out the door. Naturally, they had picked the hardest one: an expanding video creative served inside an iframe. Within 24 hours of starting, I got something working that saved the deadline by exploiting a browser quirk of the time to break out of the iframe and resize it from its parent page. Because that relied on an overlooked security hole, we later replaced it with proper cross-origin messaging using `postMessage`.

Fixing that first creative was only the start. Once we saw what rich media actually demanded, we added the pieces it called for: a dedicated Node.js reporting service to collect rich-media metrics, CDNs and edge caching to distribute heavy assets, and a client-side JavaScript library to send reports asynchronously out of the ad's critical path. Each addition had a clear job tied to a real requirement.

Mediaplex taught me that simplicity can run at extraordinary scale, and that an architecture still has to evolve when the problem changes shape. Serving billions of text ads and serving billions of interactive ads are fundamentally different engineering problems, even when the traffic graph looks the same.

### Deleting code is part of the job

It works backwards too.

When two components drift close enough that maintaining both hurts, collapse them into one. When a native browser feature (like `<dialog>`, container queries, or `structuredClone`) reaches your supported browsers, rip out the polyfill or custom utility it replaces. When an experiment gets shelved, delete its scaffolding instead of leaving dead abstractions behind "just in case."

Deleting code makes a lousy sprint demo. Nobody throws a party for the dependency you didn't upgrade or the bug that couldn't happen because the layer no longer exists. Yet over a five-year codebase, steady pruning is what keeps small teams moving at small-team speed.

### Profile before you "optimize"

Skipping a framework doesn't magically make your app fast. You can write sluggish, janky vanilla JavaScript just as easily as sluggish React: rebuilding large DOM subtrees on every keystroke, kicking off waterfalls of sequential `fetch` calls, blocking the main thread with heavy math, or hammering `localStorage` inside a tight loop.

Open the profiler and fix what it shows you. If updates are janky, patch the text nodes that changed instead of blowing away `innerHTML` for the whole container. If the list is enormous, paginate it or window it; nobody is reading 10,000 rows at once. Push heavy math into a Web Worker. If loading is slow, the Network tab will usually show you a sad little staircase of requests that could have run in parallel.

And if a library fixes a gnarly rendering bottleneck better than your hand-rolled code, use the library. Users only care that the screen keeps up.

### Server rendering is often the cleanest choice

Nothing about browser-native development forces you to render every page in client-side JavaScript.

If you're building content pages, public event listings, docs, or mostly form-driven admin screens, rendering clean HTML on the server and sprinkling in small browser modules or custom elements where interactivity pays off is hard to beat. Links work natively, the server sends usable HTML without waiting for client rendering, and you avoid state serialization, client routing, and hydration headaches.

Save rich client-side runtimes for screens that behave like interactive applications: editors, live consoles, games, offline-capable tools. Mixing server-rendered HTML with client-side Web Components lets you use both halves of the web where each fits best.

### What about a fifty-developer team?

The fair pushback to lightweight stacks is always scale: two engineers can stay aligned over coffee, while fifty engineers need guardrails or you end up with fifty incompatible mini-frameworks inside one repo.

That's completely true. Where teams get tripped up is assuming an all-in-one frontend framework is the *only* guardrail that works.

Large teams stay coherent through **clear boundaries and boring shared agreements**: documented component and API contracts, a small shared design-token stylesheet, automated linting and browser regression tests, a handful of reference component patterns, and clear code ownership. A framework can bundle some of those habits for you, and for some large orgs, that trade is worth every byte. It just can't draw clean boundaries for you.

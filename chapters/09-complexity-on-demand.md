## Chapter 9: Complexity on Demand

For reversible decisions, the best time to introduce an abstraction is often when you can name the pain it will relieve.

Before that point, you're guessing. Once two separate screens genuinely need the same calculation, or DOM updates visibly stutter under real data, or multiple tabs need coordinated live updates, you aren't speculating anymore. You have evidence.

Growing an application browser-natively doesn't mean keeping it small forever. It means starting simple and letting real requirements pull new structure into the codebase one piece at a time.

### Growing a real app in five stages

Take a venue booking system growing from a quick tool into a multi-venue platform:

1. **Public inquiry form.** Standard HTML form, one backend endpoint that validates and stores the inquiry, and a confirmation response. Ships in an afternoon, works everywhere, zero frontend stack.
2. **Staff inquiry list.** The office needs to see incoming inquiries and filter them. Add a page backed by a JSON endpoint, keep API fetching and validation in a plain service module, and extract a component only once a UI unit is reused or gets messy.
3. **Full booking workflow.** Inquiries turn into confirmed bookings, calendars, and settlement sheets. Now durable domain modules earn their keep: clear state ownership, server-authoritative records, and a lightweight event bus so calendar, list, and summary views stay in sync after saves.
4. **Live multi-device coordination.** Box office, door staff, and production managers are all looking at the same show on different devices. Add Server-Sent Events or WebSockets where live freshness matters, protect writes against stale revisions and duplicate submissions, and handle flaky venue Wi-Fi gracefully.
5. **Multi-venue SaaS.** Multiple venues want their own accounts on the system. If multi-tenancy was on the roadmap from day one, tenant isolation, permissions, backups, and migrations belong in the foundation right from stage one (just as we discussed in Chapter 3). If it emerged later, pause and redesign those boundaries deliberately before onboarding a second customer.

Every stage ships working software. Every layer shows up for a reason you can point to.

### Deleting code is part of the job

Complexity on demand runs in reverse too.

When two components drift close enough that maintaining both hurts, collapse them into one. When a native browser feature (like `<dialog>`, container queries, or `structuredClone`) reaches your supported browsers, rip out the polyfill or custom utility it replaces. When an experiment gets shelved, delete its scaffolding instead of leaving dead abstractions behind "just in case."

Removing code rarely shows up nicely in a sprint demo. Nobody throws a party for the dependency you didn't upgrade or the bug that couldn't happen because the layer no longer exists. Yet over a five-year codebase, aggressive pruning is what keeps small teams moving at small-team speed.

### Profile before you "optimize"

Skipping a framework doesn't magically make your app fast. You can write sluggish, janky vanilla JavaScript just as easily as sluggish React: rebuilding large DOM subtrees on every keystroke, kicking off waterfalls of sequential `fetch` calls, blocking the main thread with heavy math, or hammering `localStorage` inside a tight loop.

Fix the bottleneck the profiler actually shows you:

- **Janky updates on big screens:** patch the specific text nodes or attributes that changed instead of blowing away `innerHTML` on the whole container.
- **Huge lists:** paginate or window the visible rows instead of rendering 10,000 DOM nodes at once.
- **Heavy CPU work:** move parsing, audio, or simulation math into a Web Worker.
- **Slow loads:** check DevTools' Network waterfall and parallelize independent requests or bundle/preload hot modules if request chains are actually hurting load time.

And if a focused library or framework solves a gnarly rendering bottleneck cleaner than your hand-rolled code, use it. Users care about whether the screen responds smoothly, not about your ideological purity.

### Quality isn't optional overhead

Keeping a codebase lean is supposed to give you *more* room for fundamentals, never less:

- **Accessibility:** Native buttons, inputs, links, and labels carry you a long way, yet custom widgets still need visible focus rings, proper keyboard handling, sensible modal focus management, and clear `aria-live` updates. If a complex widget (like a full combobox or date-range picker) takes weeks to get right for screen readers, adopting a battle-tested accessible component is the smarter spend of your complexity budget.
- **Trust boundaries:** A three-file vanilla JS app can be wide open to XSS or broken auth just as easily as a massive SPA. Users own their browser, so client validation is purely UX; authorization and integrity checks live on the server. Keep untrusted strings in `textContent`, validate server responses at the boundary, and stick to the vetted security practices from Chapter 2.

### Server rendering is often the cleanest choice

Nothing about browser-native development forces you to render every page in client-side JavaScript.

If you're building content pages, public event listings, docs, or mostly form-driven admin screens, rendering clean HTML on the server and sprinkling in small browser modules or custom elements where interactivity actually pays off is hard to beat. Links work natively, the server can send usable HTML without waiting for client rendering, and you avoid many state serialization, client routing, and hydration complications. Actual load time still needs to be measured.

Save rich client-side runtimes for screens that actually behave like interactive applications: editors, live consoles, games, offline-capable tools. Mixing server-rendered HTML with client-side Web Components is one useful way to combine the two halves of the web. Frameworks that support server rendering and progressive enhancement can serve the same goal.

### What about a fifty-developer team?

The fair pushback to lightweight stacks is always scale: two engineers can stay aligned over coffee, while fifty engineers need guardrails or you end up with fifty incompatible mini-frameworks inside one repo.

That's completely true. Where teams get tripped up is assuming an all-in-one frontend framework is the *only* guardrail that works.

Large teams stay coherent through **clear boundaries and boring shared agreements**: documented component and API contracts, a small shared design-token stylesheet, automated linting and browser regression tests, a handful of reference component patterns, and clear code ownership. A framework can bundle some of those habits for you, and for some large orgs, that trade is worth every byte. Just don't confuse standardizing on one framework with having clean architecture; a standard tool is useful only if the team uses it to create clear boundaries and maintainable code.

Grow the guardrails alongside the team, strengthen the contracts at the boundaries, and choose tooling based on the coordination and quality benefits your team needs. Sometimes you can see those requirements clearly on day one.

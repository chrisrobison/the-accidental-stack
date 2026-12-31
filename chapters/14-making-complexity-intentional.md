## Chapter 14: Making Complexity Intentional

When I walked away from the default modern stack, I expected to miss things. What I found instead was that I could build a component bus, a WebGL game engine, a declarative broadcast and media studio, and a venue platform with less friction and a much more direct connection to the code I wrote. I had a great time building them, and I could see firsthand what worked and where the native platform ran out of road.

That experience is why I wrote this book. You don't have to take my word for any of it; the whole point is running the test yourself instead of inheriting a stack because everyone else already did.

### Ten rules of thumb

1. **Check the browser first.** Look at what HTML, CSS, JavaScript, and native Web APIs already ship for your supported browsers before installing anything.
2. **Know why each layer is there.** Ask what problem a tool originally solved and whether you still have that problem.
3. **Price the full lifetime of a dependency.** Count upgrades, debugging, onboarding, and exit costs, not just the thirty seconds it takes to run `npm install`.
4. **Keep source runnable when you can.** A short loop from editor to browser is hard to beat; add a compiler or bundler when measurements or language needs actually pay for it.
5. **Size the stack to the app and team.** A public inquiry form and a twenty-panel collaborative editor don't need the same architecture.
6. **Keep domain logic out of the DOM.** Draw clean contracts between data, services, and UI so you can test business rules directly and swap views later.
7. **Don't cut corners on fundamentals.** A zero-dependency repo is worthless if it ships broken security, bad data, or an unusable keyboard flow.
8. **Design foundations upfront; delay everything else.** Lock down tenancy, auth, and data ownership early, and write down what evidence would make you add or remove optional layers later.
9. **Measure honestly.** Track install weight, shipped bytes, real browser behavior, and maintenance effort, and include the numbers that don't flatter your favorite approach.
10. **Keep an exit door.** Store user data in readable formats, wrap third-party libraries behind small adapters, and leave enough notes for the engineer who opens the repo five years from now.

### The one-project challenge

If you've spent the last decade building exclusively inside frameworks, try one small experiment.

Pick a real project, maybe an internal tool, personal utility, or small dashboard, and list what it actually has to do. Start with an `index.html`, a stylesheet, and a couple of ES modules behind a plain HTTP server. See how far the browser carries you, and keep a running note of the gaps.

When you hit real friction, ask whether a native API covers it, whether a focused library solves it, or whether a framework would simplify the whole job. If you don't control the stack at work, run the smaller version from Chapter 3: keep the team's framework in place, pick one ticket where a native browser feature replaces extra code or a new dependency, verify it against the team's bar, and send it through normal code review.

When the dust settles, ask five questions:

- Which problems were already solved by the browser?
- What did my usual tools give me that I genuinely missed?
- What did each approach cost in development time, debugging, and delivery?
- Could another engineer clone, run, and change this code a year from now without fighting the toolchain?
- What would have to change for me to pick a different architecture next time?

We inherited a stack made up of decades of reasonable historical workarounds. Next time you start a project, open a blank file, look at the problem in front of you, and choose the stack on purpose.

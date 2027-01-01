## Chapter 14: Making Complexity Intentional

When I walked away from the default modern stack, I expected to miss things.

What I found instead was that I could build a component bus, a WebGL game engine, a declarative broadcast and media studio, and a venue platform with less friction and a much more direct connection to the code I wrote. I had a great time building them. I didn't need to persuade myself that I was using the right architecture; I could see for myself what worked and what didn't.

That experience is the reason I wrote this book. Yours may be different. The useful part is running the experiment rather than accepting an answer because everyone else has already accepted it.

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

Pick a real project, perhaps an internal tool, personal utility or small dashboard, and take an inventory of its requirements. If it is small enough to do so safely, start with an `index.html`, a stylesheet and a couple of ES modules on a plain HTTP server. Discover what the browser already gives you. Keep a running note of the gaps.

When you encounter friction, ask whether the platform has an API you haven't explored yet, whether a focused library can help, or whether a framework would simplify the whole set of requirements. If the last option makes sense, try it. For an existing application, one independently testable feature or component is an equally useful experiment; there's no reason to rewrite the application to prove a point.

If you don't control the stack at work, take the smaller version from Chapter 3: one feature, inside your team's framework and standards, through a normal code review.

When you're done, be honest about what you missed. Maybe it was a lot. Figure out what each version cost you to build and debug, and whether someone else could pick it up after you've moved on.

We inherited decades of reasonable decisions. The next one is yours.

Open your editor and build something.

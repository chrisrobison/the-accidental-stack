## Chapter 14: A Manifesto for Browser-Native Development

When I walked away from the default modern stack, I expected to miss things.

What I found instead was that I could build everything I wanted—a component bus, a WebGL game engine, a declarative broadcast/media studio, a venue platform—with less friction, cleaner debugging, and code that won't rot on disk while my back is turned.

This isn't a pitch for a new mandatory stack. It's ten rules for keeping your software—and your sanity—light.

### Ten principles

1. **Treat the browser as a platform, not a compilation target.** Check what HTML, CSS, JavaScript, and native Web APIs already do before bolting another runtime on top of them.
2. **Speak web standards at the boundaries.** URLs, HTTP, JSON, semantic HTML, ES modules, and DOM events outlive every framework cycle.
3. **Make every dependency earn its lifetime rent.** Compare the time to write a narrow solution against the *lifetime* cost of owning, upgrading, and debugging a third-party package.
4. **Keep your source code runnable.** The files in your editor should run in the browser without a mandatory compiler standing in the way. Optimize for production when measurements ask for it.
5. **Match the tooling to the app.** Don't pull in 115 packages and 38 megabytes of toolchain to build a simple screen unless you can name the exact return you're buying.
6. **Compose small pieces around explicit contracts.** Keep business rules out of the DOM, keep components independent, and connect them with plain properties, events, or a documented bus.
7. **Spend complexity on the problem, not the ceremony.** Use boring, proven tools for hard, dangerous jobs (databases, crypto, auth, media codecs); keep everything else ruthlessly lean.
8. **Add layers when you feel real friction—and delete them when you don't.** Plan upfront for irreversible foundations like tenancy and security; let everything else earn its way in.
9. **Measure both sides honestly.** Check install weight, shipped bytes, real browser traces, and maintenance friction—and admit where a framework actually wins.
10. **Protect your right to walk away.** Keep data readable, isolate external tools behind thin adapters, and leave the repo so someone can run it five years from now without an archeology degree.

Nothing in those ten lines bans React, Vue, or TypeScript. They simply insist you *choose* them instead of inheriting them on autopilot.

### The one-project challenge

If you've spent the last decade building exclusively inside frameworks, try one small experiment.

Pick a real project—an internal tool, a personal utility, a small dashboard, an experiment you actually care about—and before you touch `npm init`, stop.

Write down what it has to do. Open a directory, create an `index.html`, a stylesheet, and a couple of ES modules, point a plain HTTP server at it, and start building.

Whenever you hit friction, don't immediately reach for a framework out of habit. Pause and ask: is this a real gap in the platform, or just an API I haven't used directly yet? If you genuinely need a library, test it from a CDN, vendor it if it sticks, and write down why you brought it in.

When you're done, look back at four questions:
- What did I expect to miss?
- What did I *actually* miss?
- How fast was it to debug when something broke?
- Will this exact folder still run untouched two years from now?

Maybe you'll conclude your usual framework really was worth every kilobyte for that kind of app. Great—now you know *why* instead of guessing. More likely, you'll realize how much machinery you've been dragging around out of habit—and how good it feels to put it down.

Open your editor and build something. The web grew up. We get to build like it.

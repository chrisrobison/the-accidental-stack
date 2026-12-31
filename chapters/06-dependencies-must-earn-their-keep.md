## Chapter 6: Dependencies Must Earn Their Keep

React Native upgrades were probably the single biggest contributor to my dependency fatigue.

In Chapter 2, I mentioned choosing React Native on a crypto finance contract because shipping one codebase to both iOS and Android beat maintaining two separate native apps. I stand by that call. Even when a dependency is the right choice, though, it still collects rent. What should have been a routine JavaScript package upgrade could easily swallow an entire afternoon wrestling with CocoaPods, Gradle, Xcode, and colliding transitive dependencies.

At some point, staring at a broken native build caused by bumping a minor version number, you have to ask yourself a blunt question: is this tool saving me time, or is it just trading my original problem for a different set of problems to solve?

Package managers make *installing* code frictionless. They do nothing to make *owning* code free.

### Two questions before `npm install`

Every external package is an ongoing agreement with someone else's code, assumptions, release habits, and transitive dependency tree. Before I install an npm package today, I ask two questions:

1. **Does the browser already provide this functionality?**
2. **Would it take me less time to implement this myself than to maintain the dependency over the lifetime of the project?**

That second question changes everything. Developers routinely compare *"30 seconds to run `npm install`"* against *"two hours to write it myself."* That's the wrong comparison. Compare those two hours against the *lifetime* of the repo: breaking upgrades, security advisories, peer-dependency conflicts, and debugging someone else's internals two years from now when the maintainer has moved on.

There is a difference between not reinventing the wheel and importing an entire automobile because you needed a wheel.

### A narrow utility vs. a general-purpose library

Take a classic everyday need: you have a search input filtering a local list, and you want to wait 200 milliseconds after the user stops typing before running the filter.

You could install a general-purpose utility library, or you could write nine lines of code you completely understand:

```js
export function debounce(fn, delay) {
  let timer;
  function wrapped(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  }
  wrapped.cancel = () => clearTimeout(timer);
  return wrapped;
}
```

Know what those nine lines cover and what they don't. They give you trailing execution, preserve `this` and arguments, and expose `cancel()`. They don't give you leading-edge execution, `maxWait`, or promise return values. If you only need trailing debounce, write a tiny unit test and move on with your day.

And don't mistake debouncing a keystroke for cancelling an in-flight network request. If that search box hits an HTTP endpoint, you still need `AbortController` or a request sequence counter so a slow earlier response can't overwrite a faster newer one. Whether you write `debounce` yourself or install a library, you have to solve the whole problem.

### Checking a real dependency

When a problem *is* deep enough to justify bringing in third-party code, evaluate it with clear eyes:

| Question | What you're checking |
|---|---|
| **What exact job does it do?** | Are we using 80% of this package, or 3%? |
| **Is there proof it works?** | Tests, production track record, edge-case handling, not just GitHub stars. |
| **What else rides in with it?** | Transitive packages, build requirements, bundle size, runtime assumptions. |
| **Can we contain it?** | Can we wrap the slice we use behind a small local adapter? |
| **Who maintains it, and how?** | License, release stability, security response, bus factor. |
| **How hard is the exit?** | If it's abandoned next year, how many files do we have to touch to replace it? |

### Stop counting packages and calling it architecture

A low package count isn't automatically virtuous. You can have zero npm dependencies and still maintain a tangled, undocumented custom framework that nobody else on the team can decipher. Conversely, you can have ten tiny, zero-transitive, reliable utilities that save everyone headaches.

Keep two more distinctions straight:

- **Dev/test dependencies aren't runtime dependencies.** Running Playwright to automate browser regression tests adds a tool you have to maintain in CI, yet it adds zero bytes and zero fragility to what ships to your users. Put those costs in separate buckets.
- **Dependencies don't only live in `node_modules`.** A zero-package vanilla JavaScript frontend that hard-wires its core workflow into a proprietary third-party SaaS API still has a massive dependency. If that vendor doubles prices or shuts down an endpoint, your clean repo won't save you.

### Give me boring dependencies

When a dependency belongs in my stack, I want it to be boring. Give me **MySQL**. I've been using it for decades. It's mature, predictable, well-documented, and rarely surprises me. I don't need my database to be exciting; I need it to be there when I wake up in the morning.

The same goes for the browser's own TLS stack, mature media decoders like FFmpeg, and well-established standard protocols. Those systems absorb massive, hard complexity behind stable, predictable boundaries so I don't have to own it myself.

Compare a contained dependency with an invasive one:
- A **contained dependency** stays in its lane behind a clean boundary and mostly disappears from your daily thoughts.
- An **invasive dependency** reaches into your directory structure, routing, build pipeline, data shapes, and mental model. That breadth can buy coherence for a large application, at the cost of making any future change of direction expensive.

I'll generally take the boring, contained tool unless the broader one solves a problem I would otherwise have to own.

### Build yourself an exit door

Whenever you adopt an external library for charting, rich text editing, analytics, or payments, keep its internal conventions out of your business logic.

Store your application data in plain, domain-owned objects with clear field names. Put a thin adapter file between your app and the library that translates your data into whatever format the library expects. Skip the grand "universal provider interface" for hypothetical future tools; just isolate the five functions you call into one module.

That single seam gives you one clean place to test the contract when upgrading versions, and if the library goes sideways two years from now, replacing it means rewriting one adapter file instead of touching files across the whole codebase.

Once you've decided which external tools belong in the project, the next question is how to organize your own code so the pieces stay clean as the application grows. That's Part III.

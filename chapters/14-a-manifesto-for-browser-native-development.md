## Chapter 14: Making Complexity Intentional

When I walked away from the default modern stack, I expected to miss things.

What I found instead was that I could build a component bus, a WebGL game engine, a declarative broadcast and media studio, and a venue platform with less friction and a much more direct connection to the code I wrote. I had a great time building them. I didn't need to persuade myself that I was using the right architecture; I could see for myself what worked and what didn't.

That experience is the reason I wrote this book. Yours may be different. The useful part is running the experiment rather than accepting an answer because everyone else has already accepted it.

### Ten principles

1. **Evaluate the platform you have today.** Check what HTML, CSS, JavaScript, and native Web APIs already provide, within the support requirements of your actual users.
2. **Understand how the stack got here.** Ask what problem each layer originally solved and what problem it solves for you now.
3. **Choose the right kind of complexity.** Count the benefits and costs of every dependency, including collaboration, correctness, accessibility, maintenance and deployment.
4. **Keep source runnable whenever practical.** Prefer a short feedback loop and a clear path from authored code to runtime behavior. Use compilation and optimization when they provide a worthwhile return.
5. **Match tooling to the app and the team.** A small public form and a deeply interactive collaborative editor may call for very different stacks. Familiar conventions can be as valuable as technical capabilities.
6. **Compose small pieces around explicit contracts.** Keep domain logic independent of the UI and preserve stable interfaces between parts.
7. **Never economize on fundamentals.** Use proven tools where correctness, security, data integrity and accessibility depend on them. A short dependency list is a poor substitute for quality.
8. **Make reversible choices, and name when to revisit them.** Plan ahead for critical foundations; add or remove optional layers where the evidence supports doing so.
9. **Measure honestly.** Compare install weight, shipped bytes, real browser traces, developer experience and maintenance. Publish the inconvenient results too.
10. **Protect your right to change direction.** Keep data readable, isolate external tools where it makes sense, and document how to run the system.

These principles can lead to a browser-native application or to an application built with a framework. Either can be an intentional stack.

### The one-project challenge

If you've spent the last decade building exclusively inside frameworks, try one small experiment.

Pick a real project, perhaps an internal tool, personal utility or small dashboard, and take an inventory of its requirements. If it is small enough to do so safely, start with an `index.html`, a stylesheet and a couple of ES modules on a plain HTTP server. Discover what the browser already gives you. Keep a running note of the gaps.

When you encounter friction, ask whether the platform has an API you haven't explored yet, whether a focused library can help, or whether a framework would simplify the whole set of requirements. If the last option makes sense, try it. For an existing application, one independently testable feature or component is an equally useful experiment; there's no reason to rewrite the application to prove a point.

If you don't control the stack at work, take the smaller version of the challenge from Chapter 3. Keep the framework and the team's standards in place. Pick one feature where a native capability might replace extra code or a proposed dependency. Implement it, verify it against the established requirements, and put it through a normal code review. If the first attempt is less clear or less reliable, keep the established approach. If it succeeds, you have something other engineers can try without asking for permission to rewrite the application.

When you're done, look back at these questions:

- Which problems were already solved by the browser?
- Which capabilities did my usual tools provide that I genuinely missed?
- What did each approach cost in development time, verification, debugging and delivery?
- Would another engineer be able to run, understand and modify this system after I've moved on?
- What would have to change for me to choose a different architecture?

Maybe you'll conclude your usual framework is worth every kilobyte. Great, now you know why. Or you might discover that some of the tooling you thought was essential doesn't solve any problem this particular application has.

We inherited a stack made up of decades of reasonable decisions. We have the opportunity to make the next decision deliberately.

Open your editor and build something. The web grew up. We get to build like it.

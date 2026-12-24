## Chapter 2: The Complexity Budget

I have a weakness for making machines that make things. I've designed and built 3D printers (both FDM and SLA), put together a laser cutter and engraver, and built a delta rig with a swappable toolhead that can take an extruder, a Dremel, or whatever else the job calls for.

That puts me in a slightly awkward spot when I criticize software engineers for building elaborate machinery. I get the appeal completely. Building machinery is fun.

The difference is whether the machine is the point. Designing a delta rig with interchangeable toolheads is a great engineering project in its own right. Designing one because you needed to replace a single cracked plastic knob is a different conversation.

In software, we blur that line constantly. We need a clear way to tell when our tooling is serving the work and when it has quietly become the work.

### Two kinds of complexity

Every real software problem brings unavoidable difficulty with it. A food-ordering platform has to track menus, store hours, modifiers, delivery zones, payment failures, and restaurants that run out of ingredients mid-rush. A media editor has to coordinate timelines, assets, and frame-accurate rendering. You can't install a smarter JavaScript library and make those rules disappear. That's *essential complexity*. It exists because the real world is messy.

Everything else you bring to the table (frameworks, transpilers, package managers, orchestration scripts, deployment pipelines, and the rules required to keep them talking to each other) is *incidental complexity*.

Back at the original Food.com in 1998, we ran the food-ordering app on WebObjects. The ordering domain had plenty of essential complexity on its own, yet a huge chunk of our energy went into fighting the environment around it: getting a growing team of developers onboarded into preconfigured workspaces with all the right tools and services wired up, while still making each developer's workspace easy to reach and share in-house. Because of the way WebObjects served applications, the incidental machinery around development constantly got in the way of doing the development.

Incidental complexity isn't automatically bad. A good database carries an enormous amount of internal complexity so your application doesn't have to invent crash recovery or transaction isolation. A solid framework can save you from a worse mess elsewhere.

The distinction that matters is between a **complexity bargain** and a **complexity transfer**:

- A **complexity bargain** costs less than the problem it eliminates. On a recent contract building a crypto finance app, I chose React Native without hesitation. The app had to ship on both iOS and Android, and maintaining two separate native codebases and keeping their features in lockstep would have been far heavier than taking on React Native. That was a good trade.
- A **complexity transfer** moves the hard part into a different layer without making the whole system easier to understand, run, or change. You didn't shrink the problem; you just hid it behind more config.

### Where the bill actually shows up

Teams are reasonably good at noticing server costs because an invoice arrives every month. Cognitive and maintenance costs are easier to miss because nobody sends a line-item bill for them.

Think about a developer's first afternoon on an unfamiliar codebase. Before they can ship a small fix, they have to load the business domain, the codebase layout, the language, the framework's lifecycle rules, a state library, a styling pipeline, and half a dozen config files into their head. Every layer can look defensible on its own. Stacked together, they turn routine changes into an excavation.

When something breaks after an upgrade, the maintenance tax compounds. How many layers could be responsible? Is the bug in your code, the browser, the framework's scheduler, the transpiler, the dev server, or a stale cache? Can you even reproduce it against the code you wrote?

To smoke out hidden costs, I look at complexity across five dimensions:

| Dimension | Question to ask |
|---|---|
| **Domain** | How many real-world rules and edge cases must the software model? |
| **Code** | How hard is it to trace a feature from input to outcome? |
| **Tooling** | How much machinery is required just to edit, test, and run it? |
| **Operations** | How hard is it to deploy, monitor, debug, and roll back? |
| **Organization** | How much coordination and specialized knowledge does this architecture demand? |

Don't turn this into a weighted spreadsheet score. Use it as a checklist of blind spots. A heavy framework can genuinely lower *organizational* complexity when fifty engineers need a shared structure and standard onboarding path. A two-person team may get less benefit from standardized onboarding, though a framework both developers already know can still save them a great deal of time. Conversely, a lightweight custom setup keeps tooling lean, while putting more responsibility on the team to document its own conventions clearly.

### Writing the decision down

Most stack bloat happens because choices are made casually in Slack or copied from the last repo, with no record of why those choices were made or when to revisit them.

Suppose you're building an internal reservations screen backed by existing JSON endpoints. Users browse bookings, search by customer, edit dates, and see confirmation status. Someone suggests dropping in a centralized client-side state library.

Before installing it, map out what state actually exists:

- The search query belongs to the input or the URL.
- An in-progress edit belongs to the editor until the user saves.
- The server owns the confirmed reservation record.
- The list just needs to refresh when a save succeeds.

Right now, there isn't a sprawling client state graph to manage. You could hold a tiny screen-state object and reload on save, or fire a `reservation-changed` event that interested views listen for. A dedicated store becomes worth its weight only if you end up with many independent views doing coordinated optimistic updates or needing replayable state transitions.

Write the call down in five lines:

> **Decision:** Keep confirmed reservations server-owned, hold draft edits locally, and notify open views after a confirmed save.
> **Alternatives:** Centralized client store; local state with a lightweight event notification.
> **Why:** Almost no shared mutable client state exists yet. Adding a store buys another abstraction without simplifying the actual screen.
> **Reconsider when:** Multiple views need coordinated optimistic updates, or tracing state changes starts causing real bugs.
> **Exit path:** Keep API and UI contracts independent of whichever state mechanism sits between them.

That takes two minutes to write, needs no committee approval, and does the single most valuable thing an architecture note can do: it names the **reconsideration trigger**. Choices are hypotheses about what makes a system easier to build. Naming the conditions that would change your mind makes it easy to adapt later without turning a technical tweak into a religious argument.

### The cost of refusing a tool

Simplicity cuts both ways. If you reject a mature library just because you dislike its line count, you inherit every ugly edge case it already solved. A lean directory tree isn't a win if your app chokes on valid user input or leaks user data.

Let's draw the bright line once here so I don't have to repeat it in every chapter: **a smaller dependency count is never an excuse to cut corners on security, data integrity, or accessibility.**

- Don't roll your own cryptography, password hashing, session primitives, or payment-card handling. Use vetted, actively maintained implementations and standard protocols.
- Don't invent an HTML sanitizer out of regexes when handling untrusted rich markup.
- Don't build a half-baked imitation of a complex accessible widget (date pickers, comboboxes, focus-trapped modals, internationalized formatting) if a solid, tested component saves you from breaking keyboard and screen-reader users.

Dependencies carry ownership cost. So does refusing them. Always compare the lifetime cost of *owning* your custom code against the lifetime cost of *owning* the dependency, not just the afternoon it takes to write version one.

### Make the budget explicit

Teams already know how to talk about performance budgets and cloud spend. Complexity deserves the same visibility.

Before adding a major tool or layer, run through six quick questions:

- What concrete requirement does this solve?
- How far does the platform already take us?
- What complexity does this tool remove, including coordination, accessibility, testing, and onboarding?
- What new failure modes and maintenance does it introduce?
- How cleanly could we rip it out later?
- How will we tell if the trade paid off?

On an existing codebase, run the same audit in reverse. Flag the layers you would never add if you were starting fresh today. Some of them are deeply tangled and expensive to pull out; leave them alone until the payoff justifies the surgery. Others are pure inertia and can be deleted cleanly in an afternoon.

Whatever you do, resist the urge to kick off a total rewrite just because you've fallen in love with simplicity. A rewrite doesn't make your world simpler; for months or years, it forces you to maintain two systems at once. And as I learned the hard way back in the late nineties, an over-engineered rewrite can outlive the company paying for it.

# The Accidental Stack
## How Software Got Complicated and What We Can Do About It

**Christopher Robison**

Copyright © 2026 Christopher Robison. The text of this book is licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). The code samples are licensed under the [MIT License](https://opensource.org/license/mit). The xkcd comics are by Randall Munroe, under [CC BY-NC 2.5](https://creativecommons.org/licenses/by-nc/2.5/).

---

## Contents

### Part I: How We Lost Our Way
1. The Industrialization of Hello World
2. The Complexity Budget
3. The Architecture Arrived Before the Problem

### Part II: The Platform Grew Up
4. The Browser Is the Platform
5. Source Code Should Run
6. Dependencies Must Earn Their Keep

### Part III: Composing Software
7. Small Pieces, Loosely Coupled
8. What a Car Taught Me About Web Applications
9. Complexity on Demand
10. Software That Outlives Its Tools

### Part IV: Prove It
11. Measuring the Weight
12. From Ideas to Real Applications
13. AI and the End of One-Size-Fits-All Software
14. Making Complexity Intentional

### Back Matter
- Notes and Further Reading
- Colophon
- About the Author

---

## Introduction: The Weight We Forgot We Were Carrying

I have a confession to make: I used to be pretty good at installing software so that I could write software.

There were package managers to manage, packages to configure, configuration files to configure the packages, and occasionally another package whose entire purpose was to make the configuration of the other packages less unpleasant. At some point, I would be permitted to write the application.

I was accustomed to all of this. Most of us were.

And then I stopped.

Not because I was new to web development, or because I hadn't taken the time to learn the current tools. I've been working in software since the 1990s. I've built applications using React, React Native, Angular (both generations of it), Vue, and a collection of frameworks whose names are probably now more useful for winning pub trivia than finding employment. I've built software for startups and large organizations, and I've managed the teams responsible for building it. I've worked on everything from online securities trading to pet cloning to advertising systems serving more than a billion impressions a day.

I understand why frameworks exist. I've benefited from them. I am grateful that they existed when I needed them. But I was also feeling frustrated at the state of most modern development stacks. Your development environment shouldn't be more complicated than the app you're building. A small app shouldn't need 38MB of supporting code before you can build it.

So when I decided to build applications directly on the web platform using standard HTML, CSS, JavaScript, native browser APIs, and as few dependencies as possible, something unexpected happened.

I didn't feel as though I had given something up. I felt lighter, like a great weight had been lifted from my shoulders.

The experience reminded me of the early web, when the distance between an idea and a working application could be measured in minutes. You wrote a file. You loaded it in a browser. Something happened. If it didn't, you opened the source and found out why.

Except that today's browser is vastly more capable than the ones I started with. We can build encapsulated web components, import native modules, persist structured data locally, run background computation in workers, hold open bidirectional network connections, synthesize audio, render WebGL graphics, and run applications offline. You can do an astonishing amount with the platform itself.

The tools we built around the browser tell a different story. They were answers to the browser we had at the time, and many of the answers were excellent. jQuery spared us from writing different code for different browsers. Module loaders let us organize large applications without tangling script tags. AngularJS and React gave us ways to manage a changing interface that had become too complicated to keep synchronized by hand.

The trouble is that the platform changed beneath those tools, and our defaults didn't always change with it.

That's what I mean by *the accidental stack*. Nobody sat down and designed the whole thing. We solved one problem, then another, then a third. Each solution made sense in its own context. Some became less necessary as the native platform matured; others grew into valuable tools in their own right. Their combination became our default, often before anyone asked what the next application required.

I began to wonder what we'd choose if we were making those decisions afresh, with the browser we have today rather than the browser we remember.

### Keep your frameworks if you chose them

I'm going to say this once, properly, so I don't have to keep tacking it onto the end of every page: frameworks are often the right call. They give a team a shared vocabulary, a tested ecosystem, and a sane way to manage a complicated interface. I'd happily build plenty of things with one. So when I spend the next few hundred paragraphs poking at them, assume the words "unless you actually need it" are printed in the margin. If you finish this book, take a fresh look at the native platform, and decide React is exactly what your next project needs, great. You chose it.

The choosing is the part that's gone missing. Before anyone has written down what the software needs to do, we've already installed a framework, a dependency graph, a dev server, and a compiler pipeline. The architecture shows up before the problem does.

### Spending the complexity budget

Every application comes with problems you can't dodge: the messy reality of the business, the users, the timing, the edge cases. That's *essential complexity*. It's the whole reason you're writing code.

Everything around it (abstractions, runtime libraries, build pipelines, config files, deployment glue) is *incidental complexity*. Some of it pays for itself many times over. A solid database or a well-scoped library can swallow whole categories of misery so you don't have to.

The mistake is treating any of it as free. I think of complexity as a budget, and it isn't a big one. I'd rather blow mine on the problem.

### What this book covers

I'm not pitching a new framework, and you don't need to adopt any library I've written to get value out of these pages. The premise is simple: evaluate the problem, evaluate the browser as it exists now, and choose what else you need. We'll look at what our familiar tools originally solved, which of those capabilities the platform has acquired, and what still makes the tools worth using.

I arrived at this approach by building things with it: a browser-native component bus (LARC), a vanilla JS and WebGL game engine (GX), a declarative timeline runtime for animated media (Qew Studio), and a live-venue operations platform (Backstage). Four very different problems, all built on the same bias: start with the platform, keep the pieces small enough to hold in your head, and let the problem pull in complexity instead of pre-installing it.

I've also written two companion books, *Learning LARC* and *Building with LARC*, for readers who want a deep dive into that specific architecture. This book stands on its own. If you never touch LARC, fine. The goal is to give you more freedom in how you build, not hand you another dependency.

### Why AI changes the math

AI-assisted coding makes a focused hundred-line module much cheaper to write than it used to be. It also makes it terrifyingly easy to churn out layers of architecture faster than anyone can read them. Judgment matters more now, not less. We'll dig into that in Chapter 13.

### Making software fun again

At the end of the day, I want building software to feel fun again. That means spending your afternoon on the problem you sat down to solve instead of wrestling with the machinery required to compile a button.

You'll probably disagree with some of my calls. Good. Mostly I want you to have the nerve to ask "do we need this?" the next time someone tells you a stack is just how things are done.

The best part of this job is still making something work that didn't exist yesterday. Everything else is supposed to help.

---

# Part I: How We Lost Our Way

## Chapter 1: The Industrialization of Hello World

The project that finally broke my patience with modern web stacks was a virtual Ouija board.

I built it as a fun way to experiment with AI integrations. The backend ran on Node (in hindsight, it probably should have been Python) and prompted an LLM to play the role of a spirit, replying in short phrases suited to the era it had lived in. If you weren't talking to anyone yet, or if you asked to reach someone else, it invented a spirit on the spot (name, backstory, birth and death dates) and stayed in character while a virtual planchette slid across the screen to spell out the answers. It also saved each spirit's profile and conversation history to JSON files on disk, so you could summon a spirit you'd spoken with before and pick up right where you left off. Midway through tinkering, I realized I could run a small model directly in the browser with WebLLM, so I built a client-side path for that too.

Everything worked great the last time I played with it.

Six or eight months later, I came back to the repo. Nothing had changed in my code, and it wouldn't run.

The culprit was a dependency that rejected the version of Node underneath it. I had set the project up on a pre-LTS release of Node 20, and that package wanted nothing to do with it. I should have checked my environment when I started. I didn't, because it was an experimental toy and who checks the plumbing on a Ouija board? The JSON files full of spirits and old conversations were sitting there untouched and perfectly readable. Getting the app to where I could talk to them again took far longer than it had any right to.

One careless version choice, one picky package, and a toy needed an archaeologist.

That stuck with me because I know software doesn't have to age like milk. I have code I wrote in 2010 that is still running in production sixteen years later. I still have Clonesoft, a pet-cloning application I built in 2004, and every bit of it still works except the Flash process visualization, which died when the proprietary plugin around it did. I even have the control center and signup apps I wrote for Slip.Net back in 1997. Nearly thirty years on, getting them running in a modern environment took only minor tweaks where Perl's database access had moved on.

Yes, that one's on me. But the 1997 code never asked me to remember anything of the kind, and I think that's worth being curious about.

![A hopelessly tangled diagram of Python installations and paths. Caption: my Python environment has become so degraded that my laptop has been declared a Superfund site.](docs/images/xkcd/1987.png)

*[Python Environment](https://xkcd.com/1987/), by Randall Munroe (xkcd, CC BY-NC 2.5)*

### What a starting point actually looks like

A web application can still start with an HTML file.

That sounds almost embarrassingly plain next to a modern project initializer: the CLI wizard, the spinning progress bars, several hundred nested directories, a generated config file, and a polite warning that fourteen transitive packages have moderate-to-high security advisories before you've written a single line of your own code.

Still, here is a working application:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Hello</title>
</head>
<body>
  <button id="hello">Say hello</button>
  <p id="message" aria-live="polite"></p>
  <script type="module">
    document.querySelector('#hello').addEventListener('click', () => {
      document.querySelector('#message').textContent = 'Hello, world!';
    });
  </script>
</body>
</html>
```

It has an interface, user interaction, state in the DOM, and an accessible live region. It won't win any design awards, and as soon as it grows you'll want separate modules, component boundaries, tests, a local HTTP server, and maybe (once measurements justify it) a production bundler.

None of that is required to say hello. Better yet, come back to this file in eight months or eight years, and it will still run without asking you which version of Node you have installed.

### How an accidental stack accumulated

Nobody built the modern frontend toolchain out of spite. For a long stretch of the web's history, it solved problems that really hurt.

Browsers disagreed wildly on basic DOM and CSS behavior. JavaScript had no native module system, so organizing a large codebase meant concatenating files in fragile global order. CSS had no proper layout engine for application UIs and no native encapsulation. If you wanted to use JavaScript syntax unsupported by the browsers you had to serve, transpilation was often the practical answer.

Frameworks and build tools filled those holes and let teams build ambitious apps the raw browser couldn't comfortably support.

Then the browsers got good.

JavaScript got standard ES modules. Browsers shipped Custom Elements and Shadow DOM. CSS grew Grid, Flexbox, custom properties, and container queries. Fetch, IndexedDB, Web Workers, WebSocket, Web Audio, and WebGL matured into standard, dependable APIs. Even running an LLM in the browser became possible.

The surrounding toolchain didn't automatically shrink as those gaps closed. Why would it? Millions of production apps, hiring pipelines, tutorials, libraries, and SaaS businesses were already built around it. Engineering has enormous inertia. A tool might have acquired new responsibilities in the meantime, or a team might still support older browsers. Equally, an old workaround may now be present solely because the starter template was copied from the last project.

So for any layer in your project there's what it gave you when you adopted it, and what it gives you today. I'm interested in the second one. Chapter 4 lines up some of the usual suspects.

### The four bills every abstraction sends you

Drop a library, framework, or build tool into a project and it may well save you a day. Then the bills start arriving. There's the afternoon you spend installing it, wiring up its config, and convincing your editor, CI, and deployment pipeline to agree about how it runs. There's everything you now have to hold in your head to use it correctly, much of which evaporates the day it falls out of fashion. There's the bandwidth, memory, and build minutes, plus one more place for a deploy to stall or a bug to hide. And then there's the long tail: upgrades, breaking releases, security patches, abandoned maintainers, version drift, and someday the job of ripping it out.

That last one is what got my Ouija board. On day one I didn't give the runtime a second thought. Eight months later it was the only thing I was thinking about.

### The hundred-megabyte Hello World

You've probably run a generator for a brand-new web project and watched it pull down a hundred megabytes of `node_modules` just to print a welcome screen.

My own first React version of the Chapter 11 app started out over 100MB. Even after trimming it to the essentials, its `node_modules` was still 38MB.

A massive `node_modules` directory doesn't automatically mean a massive browser bundle. Dev tooling stays on your machine, and a good bundler can tree-shake a lot of dead code before anything hits the wire. Those are separate numbers and worth keeping straight.

I don't much care about the disk space. I care about what's living in there: hundreds of transitive packages with their own release schedules, breaking changes, deprecations, and runtime assumptions. You now own the care and feeding of a miniature operating system just to edit a webpage.

### Keep your source close to the browser

The thing I missed most during my framework-heavy years, without even realizing it until I got it back, was *observability*.

When you write browser-native code, the file in your editor is the file the browser runs. When something misbehaves, you open DevTools, look at the DOM, set a breakpoint in the exact module you wrote, inspect the network request, and trace a DOM event. There's no transpiled output to mentally reverse-engineer, no framework scheduler hiding why a render fired twice, no source map that drifted out of sync with the line numbers.

Source maps and framework devtools close much of that gap, and on a complicated application they can be a big advantage. In a simple browser-native app, the ordinary browser tools are enough to trace the code you wrote.

### A better first question

Before your next project starts, try running a quick thought experiment. Strip away every tool the industry assumes you're supposed to install, and write down what the application itself has to do.

Look at what the browser already gives you for those requirements. Mark the gaps in front of you, not the hypothetical ones you might hit if the app grows tenfold next year. Pick tools that close those gaps, and leave the rest in the registry.

---

## Chapter 2: The Complexity Budget

I have a weakness for making machines that make things. I've designed and built 3D printers (both FDM and SLA), put together a laser cutter and engraver, and built a delta rig with a swappable toolhead that can take an extruder, a Dremel, or whatever else the job calls for.

That puts me in a slightly awkward spot when I criticize software engineers for building elaborate machinery. I get the appeal completely. Building machinery is fun.

The difference is whether the machine is the point. Designing a delta rig with interchangeable toolheads is a great engineering project in its own right. Designing one because you needed to replace a single cracked plastic knob is a different conversation.

In software we lose track of which one we're doing all the time.

### Two kinds of complexity

Every software problem brings unavoidable difficulty with it. A food-ordering platform has to track menus, store hours, modifiers, delivery zones, payment failures, and restaurants that run out of ingredients mid-rush. A media editor has to coordinate timelines, assets, and frame-accurate rendering. You can't install a smarter JavaScript library and make those rules disappear. That's *essential complexity*. It exists because the real world is messy.

Everything else you bring to the table (frameworks, transpilers, package managers, orchestration scripts, deployment pipelines, and the rules required to keep them talking to each other) is *incidental complexity*.

Back at the original Food.com in 1998, we ran the food-ordering app on WebObjects. The ordering domain had plenty of essential complexity on its own, yet a huge chunk of our energy went into fighting the environment around it: getting a growing team of developers onboarded into preconfigured workspaces with all the right tools and services wired up, while still making each developer's workspace easy to reach and share in-house. Because of the way WebObjects served applications, the incidental machinery around development constantly got in the way of doing the development.

Incidental complexity isn't automatically bad. A good database carries an enormous amount of internal complexity so your application doesn't have to invent crash recovery or transaction isolation. A solid framework can save you from a worse mess elsewhere.

What I care about is whether you're getting a bargain or just moving the furniture. On a recent contract building a crypto finance app, I chose React Native without hesitation. The app had to ship on both iOS and Android, and keeping two native codebases in lockstep would have been far heavier than taking on React Native. Bargain. The other kind of trade moves the hard part into a different layer and leaves the whole system no easier to understand, run, or change. You didn't shrink the problem. You hid it behind more config.

### Where the bill actually shows up

Teams are reasonably good at noticing server costs because an invoice arrives every month. Cognitive and maintenance costs are easier to miss because nobody sends a line-item bill for them.

Think about a developer's first afternoon on an unfamiliar codebase. Before they can ship a small fix, they have to load the business domain, the codebase layout, the language, the framework's lifecycle rules, a state library, a styling pipeline, and half a dozen config files into their head. Every layer can look defensible on its own. Stacked together, they turn routine changes into an excavation.

When something breaks after an upgrade, the maintenance tax compounds. How many layers could be responsible? Is the bug in your code, the browser, the framework's scheduler, the transpiler, the dev server, or a stale cache? Can you even reproduce it against the code you wrote?

When I'm trying to find where the cost is hiding, I poke at a few places. The domain is what it is. The code is another matter: can I trace a feature from a click to its outcome without a guide? How much machinery has to be running before I can edit and test anything? When it breaks in production, can I deploy a fix or roll back without holding a séance? And how many people need specialized knowledge for any of that to happen?

The answers depend on who's asking. Fifty engineers may badly need the shared structure a heavy framework imposes. Two people might not, unless they both already know it cold, in which case it could save them a pile of time.

### Writing the decision down

Most stack bloat happens because choices are made casually in Slack or copied from the last repo, with no record of why those choices were made or when to revisit them.

Suppose you're building an internal reservations screen backed by existing JSON endpoints. Users browse bookings, search by customer, edit dates, and see confirmation status. Someone suggests dropping in a centralized client-side state library.

Before installing it, map out what state exists:

- The search query belongs to the input or the URL.
- An in-progress edit belongs to the editor until the user saves.
- The server owns the confirmed reservation record.
- The list just needs to refresh when a save succeeds.

Right now, there isn't a sprawling client state graph to manage. You could hold a tiny screen-state object and reload on save, or fire a `reservation-changed` event that interested views listen for. A dedicated store becomes worth its weight only if you end up with many independent views doing coordinated optimistic updates or needing replayable state transitions.

Write the call down in five lines:

> **Decision:** Keep confirmed reservations server-owned, hold draft edits locally, and notify open views after a confirmed save.
> **Alternatives:** Centralized client store; local state with a lightweight event notification.
> **Why:** Almost no shared mutable client state exists yet. Adding a store buys another abstraction without simplifying the screen.
> **Reconsider when:** Multiple views need coordinated optimistic updates, or tracing state changes starts causing bugs.
> **Exit path:** Keep API and UI contracts independent of whichever state mechanism sits between them.

That takes two minutes to write, needs no committee approval, and does the single most valuable thing an architecture note can do: it names the **reconsideration trigger**. Choices are hypotheses about what makes a system easier to build. Naming the conditions that would change your mind makes it easy to adapt later without turning a technical tweak into a religious argument.

### The cost of refusing a tool

If you reject a mature library just because you dislike its line count, you inherit every ugly edge case it already solved. A lean directory tree isn't a win if your app chokes on valid user input or leaks user data.

So here's a line I won't cross: **a smaller dependency count is never an excuse to cut corners on security, data integrity, or accessibility.** I don't write my own cryptography, password hashing, session primitives, or card handling, and neither should you. I don't sanitize untrusted HTML with a pile of regexes. I don't hand-roll a half-working date picker or combobox when a tested one would spare keyboard and screen-reader users the pain. And nothing the browser validates counts as security; authorization and integrity checks belong on the server.

Owning code has a lifetime cost just like owning a dependency does, and the afternoon it takes to write version one is the cheap part of both.

### Make the budget explicit

Teams already argue about performance budgets and cloud bills. Complexity deserves a turn. Before adding something big, I want to hear someone say out loud what requirement it solves, how far the platform already gets us, and how painful it would be to yank out later. If nobody can answer the first one, the meeting is over early.

An existing codebase gets the same treatment in reverse. Flag the layers you would never add if you were starting fresh today. Some of them are deeply tangled and expensive to pull out; leave them alone until the payoff justifies the surgery. Others are pure inertia and can be deleted cleanly in an afternoon.

Whatever you do, resist the urge to kick off a total rewrite just because you've fallen in love with simplicity. A rewrite doesn't make your world simpler; for months or years, it forces you to maintain two systems at once.

---

## Chapter 3: The Architecture Arrived Before the Problem

After fighting the WebObjects setup at Food.com in 1998, we decided to move off it and rebuild on Java.

On paper, the migration sounded progressive and forward-looking. We leaned hard into JavaServer Pages (even though the JSP specification wasn't finalized yet) and layered on a framework whose name I can't even remember anymore. Every piece of the system got wrapped in clean abstractions, future-proofed layers, and architectural ceremony designed for scale and flexibility we hadn't earned yet.

Two years later, the company shut down. The Java rewrite was still unfinished.

We hadn't failed because the team couldn't code. We over-architected everything, and the architecture kept growing until the business ran out of runway.

Decades later the tools have new names and we're still doing it. Projects still start by choosing a stack, a folder taxonomy, a build pipeline, and three layers of indirection before anyone has nailed down what the software needs to do.

![Someone asks for the salt. Twenty minutes later their companion is still developing a system to pass arbitrary condiments, insisting it will save time in the long run.](docs/images/xkcd/974.png)

*[The General Problem](https://xkcd.com/974/), by Randall Munroe (xkcd, CC BY-NC 2.5)*

### Architecture by default

Standardization inside a company has benefits. Operations teams want predictable deployments. Engineers want shared auth, shared logging, and familiar test setups instead of reinventing them on every repo. Nobody wants four internal teams maintaining four incompatible ways to sign in the same employee.

The trouble starts when sensible consistency hardens into a rule with no escape hatch.

Say your organization runs its flagship application on a heavy component framework. Next quarter, someone needs a straightforward public marketing page with product info, an inquiry form, and a bit of interactive validation. If reusing the flagship stack gets a solid page shipped faster because the team already has the components and CI wired up, go ahead. If the same page could live happily as plain HTML, a clean stylesheet, a tiny script, and one form endpoint (no build pipeline or framework upgrades), the team should be allowed to make that call too.

Pre-selecting every layer upfront warps how a team even *thinks* about requirements. Instead of talking about what users need, every conversation immediately collapses into the vocabulary of the stack. Someone sketches a small screen; the room immediately debates which global store holds its state. Someone describes a second page; the room debates client-side routing. Someone asks for a simple business action; someone else scaffolds a controller, a service interface, a repository abstraction, and a factory to instantiate the repository.

Sometimes you need those layers. Sometimes the business action is one SQL query.

### Follow the incentives

Nobody wakes up wanting to make their job harder, so why does over-engineering win so often? Because the incentives around software development rarely reward restraint.

Developers learn what shows up in job postings, build with what they've learned, and hire people who know the same tools. Conferences, tutorials, cloud vendors, and package ecosystems reinforce the loop until an optional stack starts feeling compulsory.

Résumés tilt the board even harder. You get clear, legible credit for wrangling a sprawling stack: distributed queues, micro-frontends, custom build pipelines, multi-package monorepos. Try putting *"deleted 40,000 lines of glue code and replaced a framework app with three HTML files"* on a résumé and watching a recruiter figure out which checkbox to tick. Navigating complexity looks like seniority; preventing complexity looks invisible.

Hiring plays a role too. Managers like popular frameworks because they believe any new hire can hit the ground running. There's truth to that, up to a point. Even with a familiar framework, a new engineer still has to learn the business domain, your APIs, your data model, and the quirks of your specific codebase. Adding an extra framework layer only helps onboarding if it shrinks the total surface area a newcomer has to master, not if it adds a fifth layer of rules on top of the other four.

The last thing I want is for simplicity itself to turn into a résumé badge. The day that happens, someone will launch a twelve-week Simplicity Bootcamp with certification exams, and we'll be right back where we started.

### A little architectural subversion

What if you're not the CTO? Most of us don't get to choose their company's technology stack. You inherited a React or Vue application, a prescribed deployment pipeline, and a design system somebody spent three years building. You're going to be working in that environment on Monday morning, whatever you think of this book.

Good. There's plenty you can do on Monday morning.

You don't need to replace a stack to change the way it gets used. Take the next feature you're assigned and look at the problem before reaching for another abstraction. Maybe a component only needs a bit of state that can live locally. Maybe an existing browser API can do the job of a proposed dependency. Maybe an ostensible performance problem is six lines of CSS away from disappearing. Solve it in a way that fits the codebase you have, then let your colleagues review the result.

Start small. Pick something already on the backlog, like a single form, a layout, or one display component. Stay inside the approved framework, design system, tests, and deployment process; a private alternative stack hiding in the corner of the repo helps nobody. Then check your simpler version honestly against the same requirements, browser support, and edge cases. If it holds up, let the pull request make the argument. A diff that replaces a fragile layout helper with a few lines of CSS will beat your slide deck about the evils of frameworks every time. If people like it, move it into the shared library where the next person will find it.

I like to think of this as subversive engineering in the most constructive sense. You're challenging a habitual solution by shipping something that works, without demanding that everyone adopt your philosophy first. Review, security, accessibility and team boundaries still apply. Those constraints are part of the problem to solve, not obstacles to sneak around.

A good pull request will do more than a manifesto. (I say this having written you a whole book.)

### Let the problem dictate the shape

The browser hosts wildly different kinds of software, and forcing all of them into one template is how you end up with absurd architectures.

A documentation site is built around documents, links, headings, and search. HTML already models it natively. A live telemetry console is built around incoming events. A game is a simulation loop. A media editor revolves around a timeline document even though its UI looks like a desktop studio. Back-office admin tools revolve around records, forms, permissions, and transactions.

Let the screens drive the model and your business rules end up shaped like tabs, modals, and sidebar cards. Then someone redesigns the UI and half the code breaks.

Start with the durable concepts instead. In a food-ordering system or a venue-booking app, the backbone is orders, menus, venues, events, payments, and the state transitions between them. Those concepts shouldn't care whether today's interface is server-rendered HTML, a set of native web components, or a mobile app. The UI is just a projection of the domain.

### Planning vs. guessing

One bad way to read this book is to conclude that you should never plan ahead: just throw an HTML file in a directory, wing everything, and call the resulting mess "progressive complexity."

Please don't.

If you're building a multi-tenant platform where twenty companies share a service, data isolation, authorization, migrations, backups, and failure handling are foundations. You design those upfront, because patching tenant isolation into a live database after a data leak isn't "staying agile." It's negligence.

The filter I use is **reversibility**. Button styling, local component structure, whether a list filters on the client or the server: all cheap to change, so pick the simplest thing that works and move on. Database tenancy boundaries, who owns the authoritative data, public API contracts, the security model: all miserable to change, so sweat those before you write code.

Deep framework lock-in belongs in the miserable pile. People call a framework "just a UI layer," yet once a framework's conventions dictate your routing, state, file layout, styling, and testing, pulling it back out is a full rewrite. Treat that commitment with the same gravity you give a database schema.

### A better project kickoff

Next time a project starts, give it one afternoon before anybody says the name of a tool. Talk about who's using the thing and what they're trying to get done. Figure out where the authoritative data lives and what happens when the network drops or someone types garbage. Work out how much the browser and your existing systems already cover. Then go shopping for whatever's left, and say what would make you change your mind.

Getting working software in front of real users early teaches you ten times more than an architecture diagram ever will. Unlike a two-year rewrite on an unfinished spec, it ships while the company is still open.

---

# Part II: The Platform Grew Up

## Chapter 4: The Browser Is the Platform

There wasn't a single eureka moment when the web browser became an application platform. It was a slow, steady buildup over years until one day I looked around and thought: *wait, how much of what I've been installing is already here?*

Custom Elements and Shadow DOM. HTML `<template>` and `<slot>`. Constructable Stylesheets so components can share styles cleanly. Native ES modules and dynamic `import()`. `Proxy` and `Reflect`. `CustomEvent` and `EventTarget` for built-in pub/sub. Service Workers, Fetch, Promises, and `async`/`await`. IndexedDB. CSS Grid, container queries, and the View Transition API.

Put all that on top of a runtime that already handles networking, TLS, text shaping, layout, media decoding, accessibility trees, and hardware-accelerated compositing, and it's strange how rarely we treat the browser as the thing we're developing for. We treat it as the thing our build output lands in.

Building directly on the browser still means using abstractions, large standardized ones your users already have installed.

### Why we installed all that stuff

Every one of these tools was a relief when it arrived. I remember.

**jQuery, 2006.** A simple operation on a page could require different code for different browser engines. jQuery gave us a concise selector-based API, event handling, DOM manipulation and AJAX behind a common interface. The [jQuery team's 2006 release notes](https://blog.jquery.com/2006/10/09/jquery-102/) make cross-browser fixes a priority, because they were a priority for working developers. Today, selectors, class manipulation, events and network requests have standardized interfaces across modern browser engines. For ordinary DOM work, the original reason to install a compatibility layer is often gone. In fact, [jQuery 4.0's release in 2026](https://blog.jquery.com/2026/01/17/jquery-4-0-0/) illustrates a library itself adapting as old browser workarounds cease to be needed.

**Module loaders and bundlers.** As pages became applications, managing dependencies through a list of script tags became painful. RequireJS introduced a practical module-loading system that also addressed dependency order and asynchronous loading. Its [original design rationale](https://requirejs.org/docs/why.html) explains why developers wanted both discrete source files and efficient production delivery. Browser-native ES modules now resolve dependencies directly, and import maps let a page map named imports to URLs. A bundler remains useful for tree shaking, asset hashing, package resolution and optimizing delivery; it no longer has to be the price of entry for writing modules.

**Bootstrap, 2011.** The CSS framework gave teams a ready-made visual language, reusable controls and consistent page structure. Its second release added responsive support and its third made mobile-first responsiveness the default, as the [project's history](https://getbootstrap.com/docs/4.0/about/history/) recounts. Today, Flexbox, Grid, container queries and custom properties can solve many layout and theming problems directly. What Grid won't hand you is a design system, which was always half of what people wanted from Bootstrap.

**Transpilers and polyfills.** Writing JavaScript for different generations of browsers once meant choosing between the language features you wanted and the syntax your customers' browsers understood. Babel gave teams a way to use newer syntax while targeting older engines; polyfills supplied missing APIs where a faithful implementation was possible. The [Babel documentation](https://babeljs.io/docs) distinguishes those two jobs. As arrow functions, classes, promises, and asynchronous functions became interoperable, projects targeting supported browsers could use them directly. Transpilation remains useful for older targets, JSX, TypeScript and other source transformations. A polyfill remains useful for a capability missing in a supported browser. The important change is that you can make that decision for your target list instead of assuming every line of JavaScript needs translating.

**CSS preprocessors.** Sass and LESS brought structure to stylesheets when CSS lacked convenient variable declaration and nesting. Sass's [variables](https://sass-lang.com/documentation/variables/) and [mixins](https://sass-lang.com/documentation/at-rules/mixin/) helped reduce duplication and made large design systems easier to maintain. Native custom properties, modern CSS selectors, nesting and calculations can now cover many common uses without a preprocessor. Native custom properties also participate in the cascade and can change at runtime. Sass still has mixins and loops, and CSS doesn't, if generating rules is your thing.

**AngularJS and its contemporaries.** In the early 2010s, keeping application data and a complex DOM synchronized required a lot of bookkeeping. AngularJS made synchronization declarative through directives and model binding. Its [data-binding guide](https://docs.angularjs.org/guide/databinding) describes a model that stays in step with its view. Modern HTML forms, events, property setters, and `Proxy` can make narrow synchronization tasks straightforward; a couple of listeners may be all a small screen needs. But `Proxy` only intercepts operations. It gives you no automatic rendering scheduler, dependency tracking or lifecycle management.

**React, 2013.** React took a different approach: describe views as a function of data, compose them from components, and let the runtime handle the updates. [Pete Hunt's original explanation](https://legacy.reactjs.org/blog/2013/06/05/why-react.html) described many of the advantages that still make React attractive. The native browser now has a standard component boundary in Custom Elements, its own lifecycle callbacks, templates and style encapsulation through Shadow DOM. Those are useful foundations for UI reuse across stacks, though they stop short of React's declarative rendering, hooks and ecosystem.

Most of these libraries did three or four jobs at once. The browser has since taken over one or two of them, and it's worth knowing which.

### A timeline of capabilities, not obituaries

Here's roughly when things landed. Dates for native features mark broad cross-browser interoperability as reported by the linked compatibility sources, not the day a specification was first written. An individual project's adoption date depends on its browser support policy and audience.

| Year | Milestone | What changed for developers |
|---|---|---|
| 2006 | [jQuery](https://blog.jquery.com/2006/10/09/jquery-102/) | Cross-browser DOM and AJAX work became much easier. |
| 2009 | [CSS selectors through the DOM API (`querySelector`)](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector) | Major browsers shipped native CSS selector querying, with practical adoption growing as IE6 and IE7 retired. |
| 2011 | [Bootstrap](https://getbootstrap.com/docs/4.0/about/history/) | Shared UI conventions and layout utilities became readily available. |
| 2013 | [React's public release](https://react.dev/versions) | Composable declarative views offered a new way to manage UI state. |
| 2017 | [Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Window/fetch) and [CSS Grid](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid) | Standard HTTP requests and two-dimensional layouts became interoperable. |
| 2018 | [Native ES modules](https://web-platform-dx.github.io/web-features-explorer/features/js-modules/) | Modules worked across the major engines without a custom loader. |
| 2020 | [Custom Elements registry](https://developer.mozilla.org/en-US/docs/Web/API/Window/customElements) | Standard, autonomous custom elements became a realistic cross-browser baseline. |
| 2023 | [Import maps](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script/type/importmap) and [container queries](https://web.dev/blog/baseline-digest-aug-2025) | Browsers gained more control over named module resolution and component-relative layouts. |

So check the date on your assumptions. Then, before you ship something shiny, check that your customers have it. Check [Web Platform Baseline](https://web.dev/baseline), the individual feature's compatibility data, and your own users' devices. Baseline distinguishes the point at which the core browsers support a feature from the later point at which it is widely available.

### Compare the job, not the syntax

A small example shows why jQuery was so attractive, and why the native option is now worth considering. Given the same button and output:

```html
<button id="hello">Say hello</button>
<p id="message" aria-live="polite"></p>
```

The jQuery implementation, using its familiar contemporary event API after the elements exist:

```js
$("#hello").on("click", () => {
  $("#message").text("Hello, world!");
});
```

The native implementation, also run after the markup is available:

```js
document.querySelector("#hello").addEventListener("click", () => {
  document.querySelector("#message").textContent = "Hello, world!";
});
```

Both update the same live region with text. The second is a few characters longer and needs no jQuery runtime. That's an easy decision on a new page with just one button.

Or consider the once-common need to make one part of an application import another. Given a module that formats a booking label, a RequireJS consumer might use:

```js
require(["format-booking"], function (formatBooking) {
  document.querySelector("#booking").textContent =
    formatBooking("Mabuhay Gardens");
});
```

With an ES module exporting the same function as its default export, a script loaded with `type="module"` can express the same dependency directly:

```js
import formatBooking from "./format-booking.js";

document.querySelector("#booking").textContent =
  formatBooking("Mabuhay Gardens");
```

When evaluating a project, I like to ask what the native approach misses. If it takes six extra lines to do the same job, that's one kind of trade. If it requires reinventing a reactive renderer, an accessible component suite or a module optimizer, that's quite another. Six extra lines I can live with. A homemade renderer I can't.

### Start with HTML that already works

HTML carries behavior out of the box. A `<button>` already knows how to receive focus, fire on Space and Enter, and announce itself to a screen reader. A `<form>` already handles submission, native constraint validation, and `FormData`. A `<dialog>` already handles top-layer stacking and Escape dismissal.

And then we render a clickable `<div>` and install three packages to teach it to be a button.

Start with the native element and ask what's missing:

```html
<form action="/search" method="get" role="search">
  <label for="query">Search events</label>
  <input id="query" name="q" type="search" required>
  <button>Search</button>
</form>
```

If the server responds to `/search`, that's already a working feature before a single byte of JavaScript runs. Add a small script to intercept submission and update results inline, and you get a smooth client experience with a dependable fallback underneath. Not every app can work without JavaScript (a WebGL game or timeline editor obviously needs it), yet starting from HTML semantics saves you from reinventing browser mechanics you already own.

### CSS got good

I still remember when putting three boxes in a row on a webpage felt like negotiating a treaty between four browser engines using floats, negative margins, and `clearfix` hacks.

That world is gone. CSS Grid and Flexbox handle full application layouts natively. Custom properties give you live design tokens without a preprocessor. **Container queries** let a component adapt to the space it sits in instead of guessing from the viewport width:

```css
.card-slot {
  container-type: inline-size;
}

.event-card {
  display: grid;
  gap: 0.75rem;
}

@container (min-width: 28rem) {
  .event-card {
    grid-template-columns: 1fr auto;
    align-items: center;
  }
}
```

The **View Transition API** can animate changes within a document using `document.startViewTransition()`. Where cross-document transitions are supported, same-origin navigations can opt in through CSS `@view-transition` without introducing a client-side router just for animation. Keep navigation functional when the effect is unsupported, and respect reduced-motion preferences.

You can still make a mess of CSS. You just don't need a compiler to clean it up anymore.

### JavaScript became a complete application language

For years we reached for libraries just to survive JavaScript's rough edges. Most of the sharp ones have been filed down. ES modules and dynamic `import()` give you real dependency graphs and lazy loading with no bundler needed to run them. `async`/`await` retired the callback pyramid. `Proxy` and `Reflect` let you intercept reads and writes, which is most of what you need if you ever want lightweight reactive state. And `EventTarget` means publish/subscribe has been sitting in your browser tab the whole time.

### Native components, all the way down

Web Components aren't a single API; they're four pieces that fit together cleanly:

- **Custom Elements** let you register new HTML tags backed by standard JavaScript classes.
- **Shadow DOM** encapsulates internal markup and styles so a component doesn't accidentally break the rest of the page or vice versa.
- **`<template>` and `<slot>`** give you inert reusable markup and clean projection for caller-supplied content.
- **Constructable Stylesheets** (`new CSSStyleSheet()` paired with `shadowRoot.adoptedStyleSheets`) let dozens or hundreds of component instances share a single parsed stylesheet in memory instead of duplicating `<style>` tags across every shadow root.

What makes Custom Elements powerful is the boundary they create. A well-designed element speaks pure DOM to the outside world: attributes for simple config, properties and methods for rich data, custom events for notifications, slots for content, and CSS custom properties or `::part()` for intentional styling.

That means a component can live inside plain HTML, inside a React page, inside a server-rendered PHP view, or next to components written five years later because everybody agrees on the DOM.

What they don't give you is reactive templating or a state store. If keeping rendering and state in sync is most of your job, that matters.

### The rest of the workbench

Before installing a package for a new requirement, check what the browser already ships:

| Need | Native capability to check first |
|---|---|
| HTTP requests & cancellation | `fetch`, `Request`, `Response`, `AbortController` |
| Live server updates | `WebSocket`, `EventSource` (Server-Sent Events) |
| Structured local storage | `IndexedDB` |
| Simple preferences | `localStorage` / `sessionStorage` |
| Offline caching & interception | Service Workers, Cache API |
| Background computation | Web Workers |
| Cross-tab / context messaging | `BroadcastChannel`, `postMessage` |
| Property interception & metaprogramming | `Proxy`, `Reflect` (building blocks for reactivity) |
| In-page pub/sub | `EventTarget`, `CustomEvent` |
| UI transitions | View Transition API |
| 2D/3D graphics | Canvas 2D, SVG, WebGL, WebGPU |
| Audio & video | `<audio>`, `<video>`, Web Audio API |
| Binary data & streaming | `ArrayBuffer`, Typed Arrays, Streams API |
| Routing & URLs | `<a>`, `URL`, `URLPattern`, History API |

These are primitives, not finished business logic. `fetch` won't decide your auth strategy or retry policy for an idempotent payment. `IndexedDB` won't design your schema, and its raw callback API is verbose enough that a tiny wrapper is often money well spent. Knowing what the browser already provides simply stops you from installing a 200-kilobyte abstraction when a 30-line wrapper around a native API does the job.

### The browser is still your platform, even inside a framework

Nothing requires you to stop using the technology your team already knows just because the browser has picked up new capabilities. The container query example above works in a framework's component stylesheet as well as it does in a plain HTML page. If all you need is a card that rearranges itself as its available space changes, native CSS may remove the need for a resize listener, a state variable, and a JavaScript layout helper. The framework can continue doing the work it does well.

The same goes for other everyday chores. A basic form can lean on constraint validation and `FormData`. A simple modal is what `<dialog>` is for, though if your design system already has a good accessible one, use that. Theme values fit nicely in custom properties.

There's one particularly important boundary: let the framework own the DOM it renders. Use its supported lifecycle and element-reference mechanisms to invoke an imperative browser API when needed, and clean up resources when components disappear. Don't race the framework's renderer by manually rearranging nodes it expects to manage.

### Where the browser still draws the line

The browser is not an operating system, and it will remind you.

Browsers enforce strict security boundaries. Access to local files, hardware, clipboard, and background execution is deliberately gated behind secure contexts, permissions, and user gestures. Mobile browsers aggressively suspend background tabs and can evict local storage under disk pressure. Newer APIs (like the View Transition API or WebGPU) roll out at different speeds across engines, so you still need a clear browser support policy and sensible fallbacks.

Those constraints are mostly features of a sandbox that lets users visit untrusted URLs safely. If your app needs deep filesystem access, persistent background daemons, or tight OS integration, build a native app or reach for something like React Native, as I did on that crypto finance contract.

For everything that does belong on the web, one of the nicest consequences of all this is that the code you write can simply run.

---

## Chapter 5: Source Code Should Run

Deleting a `dist/` folder and closing the terminal tab with the build watcher in it feels unreasonably good.

Whenever practical, I prefer the source code I write to run directly on the platform it targets. For web applications written with native HTML, CSS and JavaScript, the files in the editor can be the exact files the browser loads and executes.

![Two programmers sword-fight on office chairs. A manager tells them to get back to work, hears that the code is compiling, and says carry on.](docs/images/xkcd/303.png)

*[Compiling](https://xkcd.com/303/), by Randall Munroe (xkcd, CC BY-NC 2.5)*

I'll admit there is something deeply satisfying about kicking off a long build, grabbing your Nerf gun, and terrorizing your fellow programmers with an impromptu compile war. The no-build life costs you that. I still think it's worth it.

### A mini interactive component, zero build

Suppose you're building a live door-count widget for a venue, something staff can tap on a tablet at the entrance to track attendance against capacity, get a clear warning as the room fills up, and notify the rest of the page whenever the count changes.

Four files are all it takes:

```text
door-counter/
  index.html
  styles.css
  counter.js
  door-counter.js
```

Start with the domain logic in a plain ES module that knows nothing about the DOM:

```js
// counter.js
export function createCounterState({ capacity, count = 0, warnAt = 0.85 }) {
  if (!Number.isSafeInteger(capacity) || capacity <= 0) {
    throw new RangeError('Capacity must be a positive whole number');
  }
  const clamped = Math.max(0, Math.min(count, capacity));
  return { capacity, count: clamped, warnAt };
}

export function stepCount(state, delta) {
  const next = Math.max(0, Math.min(state.count + delta, state.capacity));
  return { ...state, count: next };
}

export function getStatus(state) {
  const ratio = state.count / state.capacity;
  if (state.count >= state.capacity) return 'full';
  if (ratio >= state.warnAt) return 'near-capacity';
  return 'open';
}
```

Because `counter.js` has zero DOM calls, you can run unit tests on it directly in Node in milliseconds.

Now wrap that logic in a native Custom Element using Shadow DOM and a Constructable Stylesheet shared across every instance of the component:

```js
// door-counter.js
import { createCounterState, stepCount, getStatus } from './counter.js';

const sheet = new CSSStyleSheet();
sheet.replaceSync(`
  :host {
    display: inline-grid;
    gap: 0.75rem;
    padding: 1rem;
    border: 1px solid #d0d7de;
    border-radius: 0.5rem;
    font: 1rem/1.4 system-ui, sans-serif;
  }
  .readout { font-size: 1.5rem; font-weight: 600; margin: 0; }
  .status[data-state="near-capacity"] { color: #9a6700; }
  .status[data-state="full"] { color: #cf222e; font-weight: 600; }
  .controls { display: flex; gap: 0.5rem; }
  button { font: inherit; padding: 0.5rem 0.9rem; cursor: pointer; }
`);

export class DoorCounter extends HTMLElement {
  static observedAttributes = ['capacity', 'count'];

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.adoptedStyleSheets = [sheet];
    this.state = createCounterState({ capacity: 100 });
    this.requestedCount = 0;

    this.shadowRoot.innerHTML = `
      <p class="readout"></p>
      <p class="status" aria-live="polite"></p>
      <div class="controls">
        <button type="button" data-delta="-1" aria-label="Remove one guest">-1</button>
        <button type="button" data-delta="1" aria-label="Add one guest">+1</button>
        <button type="button" data-reset>Reset</button>
      </div>
    `;

    this.readout = this.shadowRoot.querySelector('.readout');
    this.statusEl = this.shadowRoot.querySelector('.status');

    this.shadowRoot.querySelector('.controls').addEventListener('click', (event) => {
      const btn = event.target.closest('button');
      if (!btn) return;
      if (btn.hasAttribute('data-reset')) {
        this.updateState({ ...this.state, count: 0 });
      } else {
        this.updateState(stepCount(this.state, Number(btn.dataset.delta)));
      }
    });
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(name, _oldValue, newValue) {
    const parsed = Number.parseInt(newValue, 10);
    if (!Number.isSafeInteger(parsed)) return;

    // Attributes can arrive in either order, so remember the requested count
    // and apply it again whenever the capacity changes.
    if (name === 'capacity' && parsed > 0) {
      this.state = createCounterState({ ...this.state, capacity: parsed, count: this.requestedCount });
    } else if (name === 'count' && parsed >= 0) {
      this.requestedCount = parsed;
      this.state = createCounterState({ ...this.state, count: parsed });
    }
    this.render();
  }

  updateState(nextState) {
    if (nextState.count === this.state.count) return;
    this.state = nextState;
    this.requestedCount = nextState.count;
    this.render();
    this.dispatchEvent(new CustomEvent('count-changed', {
      bubbles: true,
      composed: true,
      detail: { ...this.state, status: getStatus(this.state) }
    }));
  }

  render() {
    const status = getStatus(this.state);
    const remaining = this.state.capacity - this.state.count;
    this.readout.textContent = `${this.state.count} / ${this.state.capacity}`;
    this.statusEl.dataset.state = status;
    this.statusEl.textContent = status === 'full'
      ? 'At capacity'
      : `${remaining} remaining`;
  }
}

customElements.define('door-counter', DoorCounter);
```

Drop it into an ordinary HTML page alongside a listener for the custom event:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Main Room Door Count</title>
  <link rel="stylesheet" href="./styles.css">
  <script type="module" src="./door-counter.js"></script>
</head>
<body>
  <main>
    <h1>Main Room</h1>
    <door-counter id="door" capacity="250" count="210"></door-counter>
    <p id="log"></p>
  </main>
  <script type="module">
    document.querySelector('#door').addEventListener('count-changed', (event) => {
      const { count, capacity, status } = event.detail;
      document.querySelector('#log').textContent =
        `Last update: ${count}/${capacity} (${status})`;
    });
  </script>
</body>
</html>
```

With a few lines in `styles.css` for page typography and spacing, you have an encapsulated, accessible, reusable interactive component with clean event boundaries and pure, testable logic underneath. No bundler. No transpiler. No `package.json`.

### Serving it locally (no magic dev server required)

Native ES modules enforce standard CORS and MIME-type rules, so you'll generally serve modular apps over HTTP rather than double-clicking `index.html` off the filesystem.

That still requires zero frontend build tooling. I keep **Apache** running locally on my machine: save a file in Vim, refresh the browser, done. If you don't run Apache, nginx, Caddy, or a one-liner like `python3 -m http.server 8080 --bind 127.0.0.1` works just as well.

A static HTTP server sending files off disk is fundamentally different from a compilation daemon transforming your source into different code before the browser can understand it. I use tools constantly: Vim, Git, Apache, browser DevTools, test runners. What I avoid is making a build pipeline a permanent prerequisite for running my source code.

### Try from a CDN, then vendor what sticks

Native modules import relative paths cleanly out of the box. When you want a named module specifier instead of hardcoded paths scattered across twenty files, the browser gives you **import maps**:

```html
<script type="importmap">
{
  "imports": {
    "marked": "./vendor/marked-15.0.0.esm.js"
  }
}
</script>
<script type="module">
  import { marked } from "marked";
</script>
```

When I'm experimenting with an external browser-ready module, my workflow is simple: **first pull it in from a CDN** to see if it's worth keeping. If I'm still using it once the feature settles down, **I vendor a pinned local copy** into `./vendor/` and update the one line in the import map.

Why bother vendoring? Because a remote CDN URL is a live runtime dependency. CDNs go down, change URL schemes, get bought, or become supply-chain targets. A pinned file sitting right inside your repo means your app still works five years from now without asking permission from a third-party server. (And remember: copying a library into `./vendor/` doesn't make it "zero-dependency"; you still own keeping track of security updates for it. You've just eliminated the toolchain and network fragility around loading it.)

### Plain JavaScript, Vim, and optional type checks

Static type checking catches bugs on large teams and makes big refactors safer. What drives me crazy is turning a type checker into a mandatory compile step for code that is 95 percent plain JavaScript.

Personally, I live in Vim rather than a heavyweight IDE, so I write plain JavaScript day to day. I still try to write clean JSDoc comments to document function shapes and contracts for the next human reading the file, even if I'm not staring at IDE hover tooltips all afternoon.

If you *are* on a team that wants TypeScript's type checking without giving up directly runnable JavaScript, there's a pragmatic middle ground: annotate public boundaries with JSDoc, add `// @ts-check`, and run `tsc --noEmit --allowJs --checkJs` in CI:

```js
// @ts-check

/**
 * @typedef {{ capacity: number, count: number, warnAt: number }} CounterState
 */

/**
 * @param {CounterState} state
 * @param {number} delta
 * @returns {CounterState}
 */
export function stepCount(state, delta) {
  const next = Math.max(0, Math.min(state.count + delta, state.capacity));
  return { ...state, count: next };
}
```

The checker validates your types; the browser ignores the comments and runs the exact file you saved. It's wordier than TypeScript, but you keep the safety check without putting a transpiler between your source and the browser.

### Development vs. production delivery

Keeping development no-build doesn't forbid you from running a build step for production when measurements justify it.

For small-to-medium apps, HTTP/2 or HTTP/3 with gzip or Brotli compression and sane cache headers is often plenty fast as-is. If you end up with hundreds of tiny modules creating a measurable request waterfall on slow connections, bundle or preload them. If you want content-hashed asset filenames for aggressive long-term caching, generate them at deploy time. Several of my own projects ship a single-file built artifact for distribution while keeping day-to-day development completely build-free.

Either way, test what you actually deploy, not just your local source tree. And never put long-lived `immutable` caching on an unversioned URL. Be paranoid about Service Worker updates too, or some poor user will end up running half of last week's modules and half of today's.

### Budget for verification

Dropping the compiler doesn't mean dropping the checks. Spend the time you saved on them: fast unit tests for pure domain modules, real browser tests that exercise clicks and keyboard navigation, accessibility checks, and performance traces.

Some of those test tools will live in `devDependencies` with their own configs. That's fine. They run in your verification pipeline, not inside your user's browser, and they never stop someone from cloning the repo, serving the folder, and reading the exact code that executes.

---

## Chapter 6: Dependencies Must Earn Their Keep

React Native upgrades were probably the single biggest contributor to my dependency fatigue.

I still think React Native was the right choice for that crypto finance app. Right choices send invoices too. What should have been a routine JavaScript package upgrade could easily swallow an entire afternoon wrestling with CocoaPods, Gradle, Xcode, and colliding transitive dependencies.

At some point, staring at a broken native build caused by bumping a minor version number, you have to ask yourself a blunt question: is this tool saving me time, or is it just trading my original problem for a different set of problems to solve?

Package managers make *installing* code frictionless. They do nothing to make *owning* code free.

### Two questions before `npm install`

Every package is a long-term relationship with someone else's code, release habits, and whatever *they* depend on. So before I install one, I ask whether the browser already does this. If it doesn't, I ask whether writing it myself would take less time than looking after the dependency for as long as the project lives.

The second half is the part people skip. We routinely compare *"30 seconds to run `npm install`"* against *"two hours to write it myself."* That's the wrong comparison. Compare those two hours against the *lifetime* of the repo: breaking upgrades, security advisories, peer-dependency conflicts, and debugging someone else's internals two years from now when the maintainer has moved on.

There is a difference between not reinventing the wheel and importing an entire automobile because you needed a wheel.

![A tall, precarious tower of blocks labeled all modern digital infrastructure, resting on one tiny block: a project some random person in Nebraska has been thanklessly maintaining since 2003.](docs/images/xkcd/2347.png)

*[Dependency](https://xkcd.com/2347/), by Randall Munroe (xkcd, CC BY-NC 2.5)*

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

When a problem *is* deep enough to deserve third-party code, snoop around before you commit. Are you using 80% of the package or 3%? Does anyone run it in production, or does it just have a lot of stars? Look at what rides in with it, and at who maintains it and what happens if that person gets bored. Then picture it abandoned next year and count the files you'd have to touch.

### Stop counting packages and calling it architecture

A low package count isn't automatically virtuous. You can have zero npm dependencies and still maintain a tangled, undocumented custom framework that nobody else on the team can decipher. Conversely, you can have ten tiny, zero-transitive, reliable utilities that save everyone headaches.

And count the right things. Playwright in CI is something you have to maintain, but it adds zero bytes to what your users download. Meanwhile a zero-package vanilla frontend whose core workflow is hard-wired into some SaaS company's API has an enormous dependency that will never show up in `node_modules`. When that vendor doubles its prices, your pristine repo won't care and you will.

### Give me boring dependencies

I'm not anti-dependency. I'm anti-dependency without a compelling return on investment.

When I do take on a dependency, I want it to be aggressively boring. Give me **MySQL**. I've been using it for decades. It's mature, predictable, well-documented, and rarely surprises me. I don't need my database to be exciting. I need it to be there when I wake up in the morning.

A great dependency stays behind a clean boundary and you forget it's there. The invasive kind gets into your directory structure, your routing, your build, your data shapes, and eventually your head.

### Build yourself an exit door

Whenever you adopt an external library (for charting, rich text editing, analytics, or payments), don't let its internal conventions leak straight into your business logic.

Keep your application data in plain, domain-owned objects with clear field names. Put a thin adapter file between your app and the library that translates your data into whatever format the library expects. Don't over-engineer a grand "universal provider interface" for hypothetical future tools; just isolate the five functions you call into one module.

Now you have one place to test when you upgrade, and if the library goes sideways in two years you rewrite one file and not your whole codebase.

That takes care of other people's code. Yours can rot too.

---

# Part III: Composing Software

## Chapter 7: Small Pieces, Loosely Coupled

Everybody in software claims to love modularity. The hard part is drawing the boundaries in the right places.

Splitting a ten-thousand-line app into a hundred files doesn't automatically make it modular. If forty of those files mutate the same shared state object, depend on mysterious initialization order, and can't be tested without booting the entire application, you haven't built a modular system. You've just spread a monolith across more folders.

A component earns its boundary when it has one recognizable job, a clear public contract, and enough independence that you can understand it or rip it out and replace it without rewriting the neighbors around it. That is equally true of a native custom element, a React component, or a server-rendered template.

### Separate the domain from the DOM

Take a live-venue schedule showing a sound engineer's upcoming shows. A `<show-list>` component might accept a list of show summaries, render them cleanly, and emit an event when the user picks one. It shouldn't know or care whether picking a show opens an editor, loads a stage plot, or triggers a print sheet.

The *component* renders shows and reports user intent. It does **not** own the authoritative show data, the pricing rules, or the conflict checks.

One of the fastest ways a component-based app turns ugly is stuffing everything into UI components simply because components are convenient buckets. Business rules, `fetch` calls, caching, state coordination, and formatting all pile into the same element class until you find yourself instantiating a DOM node just to calculate a settlement total.

Keep durable domain logic in plain JavaScript modules instead:

```text
domain/
  bookings.js
  settlements.js
services/
  booking-api.js
components/
  show-card.js
  show-list.js
  booking-editor.js
app.js
index.html
```

Call the folders whatever you like. What matters is which way the imports point. `settlements.js` must never import `booking-editor.js`. The UI calls into domain and service modules, never the other way around. That way your business rules run in Node tests in milliseconds, and when you later build a compact mobile view for door staff alongside an office dashboard, both interfaces share the exact same rules underneath.

### Design the outside first

Before writing a single line of Shadow DOM rendering, design how the rest of the page will talk to your element.

Suppose you need a compact interactive summary card for an upcoming event:

```html
<event-summary event-id="ev-412" heading="Late Night Jazz"
               doors="20:00" capacity="250"></event-summary>
```

Keep the public surface simple: attributes for basic declarative config, properties for structured objects when strings aren't enough, and a standard `CustomEvent` when the user acts on it:

```js
export class EventSummary extends HTMLElement {
  static observedAttributes = ['heading', 'doors', 'capacity'];

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });

    this.titleEl = document.createElement('strong');
    this.metaEl = document.createElement('p');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Open show';

    button.addEventListener('click', () => {
      this.dispatchEvent(new CustomEvent('event-select', {
        bubbles: true,
        composed: true,
        detail: { id: this.getAttribute('event-id') }
      }));
    });

    root.append(this.titleEl, this.metaEl, button);
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  render() {
    const doors = this.getAttribute('doors') ?? 'TBA';
    const capacity = this.getAttribute('capacity') ?? '—';
    this.titleEl.textContent = this.getAttribute('heading') ?? 'Untitled event';
    this.metaEl.textContent = `Doors ${doors} · Capacity ${capacity}`;
  }
}

customElements.define('event-summary', EventSummary);
```

It isn't much code, but look at what you get. Untrusted strings go into `textContent` and never into `innerHTML`. The button is a real `<button>`, so keyboard users get focus and activation for free. And callers listen for `event-select` without knowing a thing about what's inside.

If you later swap the internal rendering to a `<template>`, add Constructable Stylesheets, or even pull in a tiny rendering helper inside that one component, nothing outside `<event-summary>` breaks because the DOM contract stayed stable.

### What a component contract should answer

Once a component is more than a one-off, leave a comment at the top saying what goes in (attributes, properties, slots) and what comes out (events, and the shape of `event.detail`). Say which state is its own and which belongs to somebody else. Check that whatever `connectedCallback()` starts, `disconnectedCallback()` stops. And decide what it shows when the data is missing or the request fails, because one day it will.

When a component starts accumulating twenty-five optional attributes to handle every corner case on the site, stop. At that point, you're building an undocumented mini-framework instead of a component.

### Composition beats kitchen-sink components

Resist the urge to build one universal `<super-dashboard>` element configured by a 300-line JSON schema. Small, focused elements composed in plain HTML are dramatically easier to read, test, and rearrange:

```html
<venue-dashboard>
  <date-range-filter></date-range-filter>
  <door-counter capacity="250"></door-counter>
  <upcoming-events></upcoming-events>
  <settlement-alerts></settlement-alerts>
</venue-dashboard>
```

Just reading those six lines tells a new engineer the shape of the screen. You can drop a new widget in or pull an old one out without surgery on its siblings, *provided* those siblings aren't hard-wired straight into each other's internals.

For immediate parent-child wiring, properties and normal DOM events work fine. Once half a dozen independent widgets on a page all need to stay in sync without knowing each other exist, you need a cleaner way for them to talk.

Funny enough, the best answer I ever found for that problem came out of my garage.

---

## Chapter 8: What a Car Taught Me About Web Applications

I wrench on my own cars, and the reason I know my way around CAN buses and OBD-II is a small hardware project I built for a convertible.

I wired a custom device onto the car's CAN bus and programmed it to watch for the keyfob unlock signal. Tap unlock normally and the car behaves just as the factory built it. Hold unlock for three seconds, and my little module sends the right messages onto the bus to drop the convertible top automatically.

Halfway through getting that working, something clicked that had nothing to do with cars.

Think about what I had *not* done. I hadn't reflashed the keyfob receiver to tell it my device existed. I hadn't modified the convertible-top controller to accept a new caller. I hadn't run dedicated wires from every sensor to every actuator. The car's controllers all sat on a shared bus, speaking agreed-upon messages. Because the pieces were loosely coupled around a simple communication contract, I could plug an entirely new capability into a complex, reliable machine without breaking anything already running.

Sitting there in the garage, I started wondering: why don't we build web applications out of independent components like that?

### From CAN bus to Page Area Network

Native Web Components already give you clean encapsulation. What they don't give you out of the box is a tidy way for sibling components spread across a page to coordinate without tangling together.

Say you have three widgets on an events page: a search bar, a matching-events list, and a result count. Wiring them directly is easy enough: the search bar updates the list, the list updates the count.

Now add a calendar view, a venue map, and an active-filters bar. Suddenly every widget knows where three other widgets live, what methods they expose, and which order they mount in. Remove one widget and you're hunting down broken references across the whole page.

A shared message bus flips that wiring inside out. That's the exact idea behind the Page Area Network (**PAN**) at the heart of my LARC project. The search bar publishes a `filters.changed` message. A data service listening to that topic fetches the matching events and publishes `events.loaded`. The list, counter, calendar, and map each subscribe independently and update themselves.

Add a new view later? Drop it on the page and subscribe; nothing else changes. Rip out the map? Everything else keeps humming without a single broken import.

### Start with a twelve-line native bus

You don't even need a library to try this pattern. The browser already gives you `EventTarget` and `CustomEvent`:

```js
// bus.js
const target = new EventTarget();

export function publish(topic, detail) {
  target.dispatchEvent(new CustomEvent(topic, { detail }));
}

export function subscribe(topic, handler, options = {}) {
  const listener = (event) => handler(event.detail);
  target.addEventListener(topic, listener, options);
  return () =>
    target.removeEventListener(topic, listener, options.capture ?? false);
}
```

Any module on the page can publish a domain fact without holding a reference to a single consumer:

```js
publish('booking.saved', {
  id: 'B-104',
  revision: 8
});
```

Note what this tiny bus *doesn't* do. Unlike a fuller implementation like LARC's PAN bus, these twelve lines have no wildcard topic matching, no retained last values for late-joining subscribers, no request/response helper, and no built-in message inspector.

More importantly, **`dispatchEvent` runs every listener synchronously** right inside the `publish()` call. A slow listener blocks the publisher, an uncaught exception in one handler needs care, and a handler that triggers another `publish()` runs re-entrantly on the same call stack. That's completely fine for light in-page coordination as long as you know it's synchronous and don't treat it like a durable background queue.

### How to keep an event bus from turning into spaghetti

The fastest way to ruin an event-driven architecture is confusing *"no direct imports"* with *"no coupling."*

If Component A publishes a message and the app breaks unless Component B receives that exact payload, they are still coupled. The dependency just moved from an `import` line into a runtime message contract. Left sloppy, a bus turns debugging into guesswork.

The cure starts with names. A topic called `update` or `data` turns your trace log into a séance. `booking.saved` or `door.count.updated` tells you what happened. Write each topic down in one place with who publishes it and what's in the payload, and be clear whether it reports something that already happened (`booking.saved`) or asks for something to happen (`booking.save.requested`). Then add a tracer early. Five lines in `publish()` that log topic, time, and caller during development will catch the day Component A pokes Component B, which pokes A right back. (Keep sensitive payloads out of production logs.)

### Events are notifications, not a database

A common trap with pub/sub UIs is assuming every component was already mounted when the last message went by. What happens when a user switches tabs and mounts a fresh `<booking-detail>` element *after* `booking.saved` already fired?

Events tell you something *changed*; they are not your system of record.

A clean pattern is keeping authoritative state in a backend or a dedicated client state service, and using the bus for invalidation and snapshots. When a new component connects, it asks the service for its current snapshot (or receives it via property, or reads a retained topic if your bus supports retained messages), and then subscribes to future updates.

And never rely on a fire-and-forget bus event to guarantee a critical side effect like charging a credit card or finalizing a settlement. The service owning that operation enforces the business guarantees with the backend; the bus just tells the rest of the UI once the result is confirmed.

### Clean up your subscriptions

Web Components get mounted, moved, and detached from the DOM all the time. If `connectedCallback()` subscribes to a topic and `disconnectedCallback()` forgets to unsubscribe, you've just created a memory leak and ghost handlers firing on dead elements.

`AbortController` makes cleanup dead simple:

```js
connectedCallback() {
  this.controller?.abort();
  this.controller = new AbortController();

  subscribe(
    'booking.saved',
    (message) => this.refreshBooking(message.id),
    { signal: this.controller.signal }
  );
}

disconnectedCallback() {
  this.controller?.abort();
}
```

One `abort()` tears down every listener wired to that signal. Just remember that aborting the event listener doesn't automatically cancel an in-flight `fetch` inside `refreshBooking`; pass a signal to `fetch` as well (or guard against stale responses) so a slow response never writes into a detached element.

### Know when *not* to use the bus

Don't run everything through the bus just because you have one.

If function A needs an immediate return value from function B, call function B. If a parent component wants to pass a title or theme to its direct child, use an attribute or property. If a button needs to notify its immediate parent form, a normal bubbling DOM event is clearer and more standard.

Reach for a shared bus when multiple independent parts of the screen care about the same domain events and shouldn't be wired directly to each other. Just like the CAN bus under my dashboard, it shines when you want a system that keeps working and stays open to new capabilities long after the original parts were bolted in.

---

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

---

## Chapter 10: Software That Outlives Its Tools

Work in software long enough and you end up doing digital archeology.

You pull down a project that solved a simple, well-understood problem and then spend two days trying to resurrect the dead civilization of runtimes, package managers, and build plugins required just to see it run.

Think about what made it through in Chapter 1. The Perl from 1997 ran with minor fixes, Clonesoft lost only its Flash animation, and the Ouija board's JSON files were fine even while the app around them wasn't. Standards and plain data hold up. Plugins and specific runtime versions are where I've been bitten.

You can't freeze the world around your software. Operating systems tighten security, APIs retire, hardware moves on. You *can* design so your work survives the tools you used to build it.

### Standards outlast products

A single vendor's library or runtime lives on that vendor's roadmap. When priorities shift, Flash gets retired, or a framework drops a major version and rewrites its mental model, everyone downstream pays the bill.

Web standards move slowly, sometimes maddeningly so, and I've come to love them for it. URLs, HTTP, semantic HTML, CSS, ES modules, JSON, and standard DOM events don't belong to one company. Dozens of implementations and billions of pages depend on them continuing to work. Building your boundaries out of standards doesn't guarantee immortality, yet it shifts the odds dramatically in your favor.

![How standards proliferate: there are 14 competing standards, someone resolves to create one universal standard, and soon there are 15.](docs/images/xkcd/927.png)

*[Standards](https://xkcd.com/927/), by Randall Munroe (xkcd, CC BY-NC 2.5)*

Which is not to say every new "standard" deserves the name. I mean the boring ones that already won.

### Keep the data readable after the app is gone

Ask one brutal question about anything you build: **if this application disappears tomorrow, what happens to the user's work?**

For creative tools and business systems alike, the data almost always matters longer than the UI wrapped around it. Documents, timelines, music, customer records, and financial ledgers shouldn't be trapped inside an undocumented binary blob or a framework's private serialized store.

That's why I love human-readable text formats wherever they fit: JSON, plain text, declarative timeline specs (which we'll look at in Qew Studio in Chapter 12). Binary formats obviously win for images, audio, video, and high-volume datasets. Wherever humans create, inspect, version-control, or migrate work, keep the canonical representation clean, documented, and independent of today's editor.

For database-backed systems, treat **clean data export** as a first-class feature, not an afterthought. A documented schema and portable JSON or CSV export respect the people trusting your software with their work.

### What we lost when open protocols shrank

If you used the web in the 1990s and 2000s, you remember how normal it was for different tools to interoperate across boundaries: RSS feeds, Usenet, IRC, XMPP, open email, websites linking freely without walled gardens.

None of those protocols were utopias; spam, moderation, and rough UX caused headaches. Still, they gave users something rare: the ability to pick a different client without abandoning their data or their network.

Application architecture faces the same trade-off on a smaller scale. Adopting a slick, all-encompassing framework or proprietary cloud platform can feel effortless on day one, right up until you realize every component, route, query, and test is written in its private dialect. Sometimes that convenience is a great bargain. Just never sign away portability by accident.

### Build for the engineer five years from now

Picture a stranger cloning your repo on a quiet Tuesday afternoon. After two years, your future self is basically that stranger.

Can they figure out how to run it in five minutes? Can they tell which interfaces are public contracts and which files are internal helpers? If a vendored dependency needs an update or replacement, is its exact version visible? Can they run the test suite locally without begging for credentials to a retired staging server?

You don't need a 400-page wiki (and I say that as someone who has written more documentation than is strictly healthy). A short README with the actual commands gets that stranger most of the way. Pin your versions, *including the runtime*, as a certain Ouija board owner can tell you. Document your data formats and migrations. Keep some fast tests that don't need the outside world. Write down how to deploy and how to back out, plus a few lines about why you made the big calls.

### Evolve internals freely; protect public contracts

Longevity depends on knowing *where* change is cheap and *where* change hurts others.

Inside a component or behind a service boundary, refactor ruthlessly: swap a rendering technique, tune a SQL index, replace a vendored helper behind an adapter. At your public boundaries (HTTP APIs, saved file formats, published custom element events, database exports), move carefully: prefer additive changes, version breaking transitions explicitly, and give consumers a clear migration path.

### The right to walk away

When you evaluate any tool, framework, or platform, the most underrated question isn't *"How fast can I start using this?"* It's **"How hard is it to stop using this?"**

That brings us to Part IV: prove it.

---

# Part IV: Prove It

## Chapter 11: Measuring the Weight

Question the usual stack long enough and someone will rightly ask for numbers.

I welcome that question, though I distrust most framework benchmarks. It is ridiculously easy to rig a comparison so your favorite approach looks unbeatable: pick a toy task that flatters your tool, omit real-world edge cases, tune your own code carefully, and compare it against a bloated starter template nobody would ship in production.

A tiny Hello World doesn't prove much. What matters is what an architecture costs across real work: setup, source code, shipped bytes, browser performance, and maintenance.

### A fair head-to-head: Venue Bookings Manager

To measure something concrete instead of waving hands, I built the same small, realistic application twice: once in **browser-native HTML, CSS, and ES modules**, and once in **React + Vite**.

Both apps talk to the exact same local JSON API server and implement the exact same specification:

- Fetch and render a table of venue bookings (`GET /api/bookings`).
- Live search (debounced 200ms) and status filtering (`all`, `inquiry`, `confirmed`, `cancelled`).
- Stale-response protection using `AbortController` and a request sequence counter so slow earlier responses never overwrite newer queries.
- Live summary counts (`Showing`, `Confirmed`, `Inquiries`, `Cancelled`).
- Inline edit panel with client- and server-side validation (`PATCH /api/bookings/:id`), disabled submit state while saving, clear loading/error/empty banners, and keyboard focus management.
- Identical visual styling (`styles.css`), identical pure validation and summary logic (`domain.js`), and identical HTTP client code (`api.js`).

Crucially, the React version is **lean and idiomatic**: just `react`, `react-dom`, `vite`, and `@vitejs/plugin-react`. No router, no state library, no CSS-in-JS, no component kit. And we measure React's **minified, tree-shaken production build** (`vite build`), never dev mode.

### The numbers

Both versions were measured on Linux x64 with Node `v22.23.5`, React `19.3.1`, and Vite `7.3.8`. Shared domain unit tests and live HTTP API tests (`node --test`) passed 5/5 checks, and both `native/` and `react/dist/` served cleanly from the same HTTP server. Compressed sizes use gzip level 9 per deployed file.

| Metric | Browser-Native | React 19 + Vite 7 | Ratio / Delta |
|---|---:|---:|---:|
| Clean `npm install` time | 0 ms | 11,660 ms (~11.7 s) | N/A |
| Installed packages (`package-lock.json`) | 0 | 115 | +115 packages |
| `node_modules` disk footprint | 0 B (0 files) | 38.7 MB (2,273 files) | +38.7 MB |
| Production build time (`vite build`) | 0 ms | 2,229 ms (~2.2 s) | N/A |
| First-party source files | 5 | 8 *(incl. config/entry)* | +3 files |
| First-party source lines | 457 | 437 | **-20 lines (React)** |
| First-party source bytes | 13,837 B | 13,839 B | ~equal |
| Deployed files | 5 | 3 *(bundled + hashed)* | **-2 requests (React)** |
| Deployed total (raw) | 13,837 B | 231,368 B | 16.7× larger |
| Deployed total (gzip-9) | 4,702 B | 72,396 B | 15.4× larger |
| Deployed JS only (raw) | 8,437 B | 229,046 B | 27.1× larger |
| Deployed JS only (gzip-9) | 2,843 B | 71,305 B | 25.1× larger |

Look at the breakdown file by file:

- **Browser-native deployed files (raw / gzip-9):** `index.html` (3,066 / 953 B), `styles.css` (2,334 / 906 B), `app.js` (6,249 / 1,802 B), `domain.js` (1,289 / 594 B), `api.js` (899 / 447 B). Notice that this is **unminified source code** served straight off disk, and it is still about 4.7 KB gzipped in total.
- **React + Vite deployed files (raw / gzip-9):** `index.html` (388 / 271 B), `assets/index-DnYkROXQ.css` (1,934 / 820 B), `assets/index-BlAihWqb.js` (229,046 / 71,305 B).

Even with no extra runtime libraries (no router, no Redux, no date library, no UI kit), this React + Vite implementation used **115 development/install packages, 38.7 MB across 2,273 files on disk, and about 25× more gzipped JavaScript** in the deployed artifact. Those are measurements of these two implementations and configurations, not fixed costs for every React or browser-native application.

### The parts that don't flatter me

If you only stare at the bottom rows of that table, it looks like a blowout. The middle rows are less convenient.

**1. React took slightly *less* first-party code to write.**
437 lines versus 457 lines, and virtually identical source bytes (13,839 B vs. 13,837 B). Why? Because JSX let us declare the table, badges, empty state, and controlled form directly from state. In the browser-native `app.js`, we had to write explicit imperative helpers (`renderBanner`, `renderSummary`, `renderTable`, `renderEditor`, `populateEditor`) and remember to call the right ones after every state transition.

For a single screen like this, manual DOM rendering is completely manageable: just 230 lines of clear, readable JavaScript. Stretch that screen into a deeply interactive editor with twenty interdependent panels and live cross-filtering, and React's declarative rendering may save enough engineering effort to justify those 71 kilobytes. We haven't measured such an editor here.

**2. Vite gave us fewer files and content-hashed caching for free.**
The React build produced 3 files (`index.html`, one hashed CSS file, one hashed JS bundle). You can serve `assets/index-*.js` with `Cache-Control: public, max-age=31536000, immutable` safely on day one. The browser-native version serves 5 unbundled files at static URLs. They are fast over HTTP/2, but if you want aggressive immutable caching without stale-file bugs, you still need a versioning or deploy-manifest step.

**3. These numbers don't measure everything.**
Setup, disk, build, and transfer weight are objective and reproducible, which is why they're easy to publish cleanly. They do *not* measure cold-start browser paint latency on a low-end phone, runtime frame drops under 5,000 rows, or how fast an unfamiliar developer adds a new feature six months later. The measurement script also regenerates the npm lockfile during a clean install; a future run can resolve different package versions or take a different amount of time. The recorded versions and results are a snapshot, not a promise that the same totals will hold indefinitely.

### How to measure the rest on your own apps

Before your team argues about architecture, go get your own numbers, and don't mash them into one score. Time a clean checkout and install. Count what you ship. Load it cold on a mediocre phone and on a bad network. Run the same acceptance tests against both versions, keyboard included. Hand a small new requirement, like adding a cancellation reason, to someone who didn't write either one and watch what happens. Then come back in a year and see whether it still starts.

That last one never appears in a synthetic benchmark, and it's the one I care about most. Look back at our table: `native/` has **0 packages** that can deprecate, break on a Node upgrade, or trigger a transitive security audit next year. `react/` has **115**, before you've even installed a router or a form library.

For this one screen, React saved me twenty lines and handed me cacheable filenames, and it cost 115 packages and about 68 extra kilobytes of compressed JavaScript. What either version costs to live with for five years, I don't know.

---

## Chapter 12: From Ideas to Real Applications

Everything looks clean in a three-button tutorial.

Over the past few years, I've pushed this browser-native approach across four very different projects: a component communication architecture, a composable game engine, a declarative multimedia runtime, and a live-venue operations platform. None of them are perfect, and they're at different levels of maturity. Here is why I built each one, how it's put together, and where the rough edges still live.

### LARC: an alternative for composing browser-native components

LARC grew straight out of a simple frustration: I wanted a structured, practical way to build serious web applications without automatically reaching for React or Vue every time I opened a new directory.

Once the convertible-top CAN bus project (Chapter 8) gave me the mental model, the centerpiece became the **PAN** (Page Area Network) bus, a small shared messaging layer that lets native Web Components, services, and stateful modules coordinate around explicit domain topics while keeping everything else plain HTML, CSS, and ES modules.

What I like most about this design is coexistence. You don't have to blow up an existing React app or server-rendered site to try it. A custom element with a clean DOM contract can sit right inside an existing page, letting you build new features or replace aging ones without betting the company on a rewrite.

I eventually wrote two full companion books on it, *Learning LARC* and *Building with LARC*. Writing hundreds of pages about "simplicity" is its own kind of irony, and it taught me something: a lean execution model doesn't shrink your business domain. State ownership, routing, offline caching, and debugging still need discipline. Left undocumented, a message bus can hide dependencies just as badly as any framework. That is why LARC only earns its place if you pair it with clear topic contracts and tracing.

*Project:* [larcjs.com](https://larcjs.com/)

### GX: a composable game engine with swappable views

GX started for a completely unglamorous reason: I was between roles, looking for work, and wanted a meaty engineering project to keep my skills sharp.

I'd also been carrying around an itch for years: why aren't more game engines truly composable? Why not build them around a core simulation so you can swap the renderer out and look at the exact same game in 2D, 3D, first-person, third-person, or even text-only?

I built GX in vanilla JavaScript, native ES modules, and WebGL, and used it to ship five distinct incremental exploration games: desert excavation in *One Trillion Grains*, orbital salvage in *Orbital Janitor*, prospecting in *Gold Fever*, clearing snow in *Snowbound*, and mowing lawns in *Grass Roots*.

The architectural win is the wall between the simulation and everything visual:

```text
Game definitions & extensions
              |
              v
   Core engine & registries
              |
              v
      Simulation systems
     /        |         \
World     Renderer     UI / input / audio
adapter
```

Because the simulation systems (inventories, economics, recipes, discovery, progression, automation) never touch the DOM or WebGL, I can run fast economy and simulation tests headless in Node, while Playwright handles browser regression checks as a dev-only dependency. None of that test machinery ever ships to players.

Building five different games on one engine also taught me where generalization hurts. When I added layer compaction globally, it subtly broke *Gold Fever*'s prospecting balance, so it had to become opt-in. Optimization passes that sped up one game slowed down another. And writing directly against WebGL means owning the graphics plumbing yourself. That is a worthwhile trade for a focused family of games, and a terrible idea if what you need is a general-purpose 3D engine like Godot or Unreal.

*Project:* [GX source](https://github.com/chrisrobison/gx) and [playable games](https://chrisrobison.github.io/gx/)

### Qew Studio: CURTV, "Film Day at School," and safe multimedia

Qew Studio started when I was helping a friend launch a 24/7 broadcast channel for his video content. He wants to be the next MTV.

I built **CURTV** (pronounced *"See-Your-TeeVee"*, at [curtv.com/crvideo/channels](https://curtv.com/crvideo/channels)). We didn't want to burn live-streaming servers and bandwidth when nobody was tuned in, so I designed it as a scheduled broadcast illusion: every channel follows a timetable, and the instant you tune in, the player jumps to the exact playback offset where the broadcast *should* be right now. Everyone watching sees the same moment together, giving you the feel of an always-on cable channel at a fraction of the infrastructure cost.

Then I started putting together additional channels of my own using public-domain footage from the Internet Archive, including **"Film Day at School,"** playing the kind of old educational movies hungover teachers used to roll out on the classroom AV cart.

That's where I hit an unexpected wall. Those old films all had wildly different running times. To pad them out and make the lineup feel fluid and programmed like real television, I needed simple bumpers and intermission cards: a background image, a looping audio track, and a bit of animated text on screen.

I was surprised to find there was no standard, human-readable way to describe that. Your choices jumped straight from hand-coding raw HTML all the way to heavyweight tools like PowerPoint or After Effects.

That itch connected straight back to a huge pain from my years in ad tech at **Mediaplex / Conversant**. One of our biggest recurring headaches was malicious JavaScript getting smuggled inside uploaded rich-media ad creatives. Even back in the Flash era, I'd wished for a human-readable, composable, declarative format for multimedia presentations: a format where a creative is built from a clean timeline definition with **no arbitrary code executed**.

That became **Qew Studio**. A Qew project describes clips, timing, audio, and layout in plain, readable text. A small compiler turns that text into a timeline representation that the player renders, completely separate from the visual studio editor. Swap the editor or rewrite the renderer, and the creative work itself stays intact and readable.

Qew also illustrates a practical boundary around "no build": during development, I serve the ES modules straight off disk, while a small build script bundles a dependency-free single-file player for anyone who wants an easy drop-in embed. Heavy offline video rendering sits cleanly behind optional browser/FFmpeg paths instead of bloating the core runtime. And a custom declarative format isn't automatically immune to abuse. The parser, renderer, and asset-loading rules still need strict security boundaries.

*Project:* [Qew Studio source](https://github.com/chrisrobison/qew-studio) and [web examples](https://chrisrobison.github.io/qew-studio/)

### Backstage: ordinary infrastructure for live-venue operations

Live music venues run on messy, intertwined workflows: an inquiry comes in, turns into a booking, becomes an event with contracts and production specs, runs through doors and soundcheck, and ends in financial settlement.

For **Backstage**, I wanted the technology stack to stay aggressively ordinary so all my attention stayed on that business spine: a PHP backend serving JSON endpoints, MySQL/MariaDB storing the records (the boring database I argued for in Chapter 6), and a browser-native HTML, CSS, and Web Components frontend wired together with a pinned PAN module.

Because the API boundary stays clean, a compact mobile door-check view and a dense office booking dashboard can share the exact same backend rules without sharing a bloated single-page shell.

Backstage is still a working prototype, and building it was humbling: stripping out a frontend build pipeline doesn't magically solve backend operations. Even in local testing, a fresh demo database needed migrations applied before one of the public event pages would load, and production-grade auth, payments, and multi-tenant isolation still demand hard, careful engineering regardless of how clean your JavaScript is.

*Project:* [Backstage source](https://github.com/chrisrobison/panic-backstage)

### The thread connecting all four

These have almost nothing in common: a component bus, a multi-view WebGL game engine, a declarative TV-bumper and animation language, and a live-venue booking platform. What they share is how I approached them: see what the platform already does, keep the data readable, and add machinery when something hurts.

---

## Chapter 13: AI and the End of One-Size-Fits-All Software

AI coding tools have messed with the old build-or-install math. The models don't write flawless code, but drafting and iterating on a small module takes me a fraction of the time it used to. I still have to read it, test it, secure it, and own it.

### The new build-vs-buy math

Suppose you need a bespoke interactive chart, a small timeline scrubber, or a clean keyboard-accessible filter bar.

Five years ago, writing it from scratch against raw Canvas, SVG, or DOM APIs meant burning days on boilerplate and edge cases, so you imported a heavy general-purpose library and accepted its conventions forever.

Now you can spec the exact contract, constraints, and edge cases, have a coding assistant draft a 100-line browser-native module alongside targeted unit tests, inspect every line yourself, and tighten it until it does *only* what your application needs. You might end up owning a hundred lines of readable code instead of importing a large abstraction. If the generated module fails to cover important edge cases that a tested library already handles, that bargain can disappear quickly.

### The trap: industrial-speed over-engineering

The same tools will also bury you.

Coding models trained on a decade of modern web repos have internalized every heavy default in the industry. Ask an assistant to *"build a booking dashboard"* without constraints, and it will happily scaffold a framework, a bundler, three state libraries, a component kit, and six layers of service-factory boilerplate in forty-five seconds.

When I work with coding assistants, I spell out the architectural boundaries upfront:

```text
Build the bookings filter in plain HTML, CSS, and ES modules.
Keep filtering and validation logic out of the DOM layer.
Use native form controls and textContent for untrusted strings.
Do not add any runtime dependency unless you first justify what gap it closes.
Include Node unit tests for empty, invalid, and stale-response cases.
```

It can still propose a library. It just has to make its case first.

### Work in small diffs and use AI to delete code

A model can dump a thousand lines into your repo in ten seconds. Reading and verifying a thousand lines still takes human focus. Ask for small, coherent units: define one contract, write one module, run the tests, read every line, then move on.

My favorite use runs the other way: **deletion**. Ask it to audit a dependency tree for packages replaceable by native browser APIs, strip redundant wrapper layers, simplify a tangled module, or write characterization tests so you can safely rip out an old library. Removing 400 lines of glue code is one of the best outputs an AI assistant can produce.

### From bloated Swiss-army SaaS to tailored views

What really gets me going, far more than faster autocomplete, is what this does to big software.

Software spent decades forcing wildly different users into giant, one-size-fits-all SaaS products because building custom interfaces was too expensive. Everyone paid for 200 features they didn't touch and spent hours clicking through menus designed for somebody else's job.

Think about a live music venue backed by a clean, authoritative API like Backstage:
- The **booker** cares about open dates, holds, offers, and pending contracts.
- The **sound engineer** cares about stage plots, input lists, load-in times, and gear notes.
- **Door staff** just want a dead-simple ticket scan and a `<door-counter>` that works in a dark hallway on flaky Wi-Fi.
- The **house manager** wants live capacity, show timing, and immediate exceptions.

These four people do completely different jobs. Why on earth are we cramming all of them into the same sprawling dashboard?

When authoritative rules and permissions live cleanly on the backend, and UI pieces are small, composable browser-native modules, AI makes building and refining focused, role-specific interfaces cheap. Instead of one bloated Swiss-army app nobody loves, you ship small, sharp tools shaped around the person using them.

That only works if your backend contracts and permissions are sound. A tailored or AI-assisted view must never invent an authorization rule the server doesn't enforce.

### Standards are an AI superpower too

In my experience, coding assistants often have an easier time working with well-established browser APIs than with a framework whose conventions have shifted between releases.

HTML, CSS, DOM events, Fetch, ES modules, and SQL have decades of clean, stable documentation and don't break their core idioms every eighteen months. Contrast that with framework APIs where the model mixes up React 17 patterns, React 19 hooks, Next.js Pages Router, and App Router in the same file. Boring, stable interfaces are good for the next engineer and apparently good for the robot too.

---

## Chapter 14: Making Complexity Intentional

When I walked away from the default modern stack, I expected to miss things.

What I found instead was that I could build a component bus, a WebGL game engine, a declarative broadcast and media studio, and a venue platform with less friction and a much more direct connection to the code I wrote. I had a great time building them. I didn't need to persuade myself that I was using the right architecture; I could see for myself what worked and what didn't.

That experience is the reason I wrote this book. Yours may be different. The useful part is running the experiment rather than accepting an answer because everyone else has already accepted it.

### Ten principles

1. **Evaluate the platform you have today.** Check what HTML, CSS, JavaScript, and native Web APIs already provide, within the support requirements of your users.
2. **Understand how the stack got here.** Ask what problem each layer originally solved and what problem it solves for you now.
3. **Choose the right kind of complexity.** Count the benefits and costs of every dependency, including collaboration, correctness, accessibility, maintenance and deployment.
4. **Keep source runnable whenever practical.** Prefer a short feedback loop and a clear path from authored code to runtime behavior. Use compilation and optimization when they provide a worthwhile return.
5. **Match tooling to the app and the team.** A small public form and a deeply interactive collaborative editor may call for very different stacks. Familiar conventions can be as valuable as technical capabilities.
6. **Compose small pieces around explicit contracts.** Keep domain logic independent of the UI and preserve stable interfaces between parts.
7. **Never economize on fundamentals.** Use proven tools where correctness, security, data integrity and accessibility depend on them. A short dependency list is a poor substitute for quality.
8. **Make reversible choices, and name when to revisit them.** Plan ahead for critical foundations; add or remove optional layers where the evidence supports doing so.
9. **Measure honestly.** Compare install weight, shipped bytes, real browser traces, developer experience and maintenance. Publish the inconvenient results too.
10. **Protect your right to change direction.** Keep data readable, isolate external tools where it makes sense, and document how to run the system.

### The one-project challenge

If you've spent the last decade building exclusively inside frameworks, try one small experiment.

Pick a real project, perhaps an internal tool, personal utility or small dashboard, and take an inventory of its requirements. If it is small enough to do so safely, start with an `index.html`, a stylesheet and a couple of ES modules on a plain HTTP server. Discover what the browser already gives you. Keep a running note of the gaps.

When you encounter friction, ask whether the platform has an API you haven't explored yet, whether a focused library can help, or whether a framework would simplify the whole set of requirements. If the last option makes sense, try it. For an existing application, one independently testable feature or component is an equally useful experiment; there's no reason to rewrite the application to prove a point.

If you don't control the stack at work, take the smaller version from Chapter 3: one feature, inside your team's framework and standards, through a normal code review.

When you're done, be honest about what you missed. Maybe it was a lot. Figure out what each version cost you to build and debug, and whether someone else could pick it up after you've moved on.

We inherited decades of reasonable decisions. The next one is yours.

Open your editor and build something.

---

# Notes and Further Reading

## The history of web tooling (Chapters 1 and 4)

- jQuery team, [jQuery 1.0.2 (2006)](https://blog.jquery.com/2006/10/09/jquery-102/) and [jQuery 4.0.0 (2026)](https://blog.jquery.com/2026/01/17/jquery-4-0-0/).
- RequireJS, [Why Web Modules?](https://requirejs.org/docs/why.html), the design rationale for loading modules in browsers before native modules.
- Bootstrap, [History](https://getbootstrap.com/docs/4.0/about/history/).
- Babel, [What is Babel?](https://babeljs.io/docs); Sass, [Variables](https://sass-lang.com/documentation/variables/) and [Mixins](https://sass-lang.com/documentation/at-rules/mixin/).
- AngularJS, [Data Binding](https://docs.angularjs.org/guide/databinding).
- Pete Hunt, [Why did we build React? (2013)](https://legacy.reactjs.org/blog/2013/06/05/why-react.html); React, [release history](https://react.dev/versions).
- WebDX, [JavaScript modules support history](https://web-platform-dx.github.io/web-features-explorer/features/js-modules/); [Web Platform Baseline](https://web.dev/baseline); [container queries compatibility milestone](https://web.dev/blog/baseline-digest-aug-2025).
- MDN, [querySelector](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector), [Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Window/fetch), [CSS Grid](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid), [Custom Elements registry](https://developer.mozilla.org/en-US/docs/Web/API/Window/customElements), [import maps](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script/type/importmap) and [cross-document view transitions](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40view-transition).

## Browser platform and web standards

- MDN, [JavaScript modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) and [Import maps](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script/type/importmap) (Chapters 4–5).
- MDN, [Web Components](https://developer.mozilla.org/en-US/docs/Web/API/Web_components) and [Constructable Stylesheets (`adoptedStyleSheets`)](https://developer.mozilla.org/en-US/docs/Web/API/Document/adoptedStyleSheets) (Chapters 4–5, 7).
- MDN, [CSS Container Queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries) and [View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API) (Chapter 4).
- MDN, [`Proxy`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy) and [`Reflect`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect) (Chapter 4).
- MDN, [`EventTarget`](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget) and [`AbortController`](https://developer.mozilla.org/en-US/docs/Web/API/AbortController) (Chapters 4, 6, 8).
- MDN, [`Element.innerHTML`](https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML) security considerations (Chapter 7).
- TypeScript documentation, [`checkJs`](https://www.typescriptlang.org/tsconfig/checkJs.html) and `noEmit` (Chapter 5).

## Hummingbird natural history (Colophon)

- University of Michigan Museum of Zoology, Animal Diversity Web, [Trochilidae (hummingbirds)](https://animaldiversity.org/accounts/Trochilidae/): classification, range, diet, and torpor.
- Smithsonian's National Zoo and Conservation Biology Institute, [Hummingbirds](https://nationalzoo.si.edu/migratory-birds/hummingbirds): size, plumage, and flight.
- National Audubon Society, [Hummingbird Flight Is Like Nothing Else in the Bird World](https://www.audubon.org/news/hummingbird-flight-nothing-else-bird-world): flight maneuverability and wingbeat frequency.
- Alejandro Rico-Guevara, Tai-Hsi Fan, and Margaret A. Rubega, [Hummingbird tongues are elastic micropumps](https://doi.org/10.1098/rspb.2015.1014), *Proceedings of the Royal Society B*, 282 (2015), 20151014.

## Companion books and projects

- Christopher Robison, *Learning LARC: A Hands-On Guide to Modern Web Development*, LARC Press, 2026.
- Christopher Robison, *Building with LARC: A Reference Manual*, LARC Press, 2026.
- [LARC](https://larcjs.com/): browser-native component architecture and PAN bus.
- [GX](https://github.com/chrisrobison/gx) ([playable games](https://chrisrobison.github.io/gx/)): composable vanilla JS + WebGL game engine.
- [CURTV](https://curtv.com/crvideo/channels): scheduled broadcast channels that sparked Qew Studio.
- [Qew Studio](https://github.com/chrisrobison/qew-studio) ([web examples](https://chrisrobison.github.io/qew-studio/)): declarative text-driven multimedia timeline runtime and editor.
- [Backstage](https://github.com/chrisrobison/panic-backstage): live-venue booking and operations prototype.

---

# Colophon

The animal on the cover of *The Accidental Stack* is a hummingbird, a member of the family Trochilidae. The illustration is an original, AI-generated engraving-style interpretation of a hummingbird in flight; it does not depict an identified species.

**Scientific classification**

- Kingdom: Animalia
- Phylum: Chordata
- Class: Aves
- Order: Apodiformes
- Family: Trochilidae

Hummingbirds are native to the Americas, with the greatest diversity in the tropics. Their closest relatives include the swifts and treeswifts. They are among the smallest birds in the world: the bee hummingbird (*Mellisuga helenae*) of Cuba weighs about two grams.

What sets hummingbirds apart is their extraordinary maneuverability. They can remain suspended in midair, fly backward, and make abrupt changes in direction. Their wings beat dozens of times a second, producing the distinctive hum that gives the birds their name. Many species also have iridescent throat feathers, or gorgets, whose brilliant colors can appear or disappear as the angle of the light changes.

Such aerial acrobatics come with an enormous appetite. Hummingbirds feed largely on nectar and supplement their diet with small insects. To conserve energy, many can enter a state called torpor, during which their body temperature and metabolic rate fall considerably.

One of my favorite discoveries about the hummingbird is comparatively recent. For a long time, scientists thought the grooves in its tongue filled with nectar through capillary action. In 2015, researchers using high-speed cameras demonstrated a different mechanism: the tongue is compressed as it passes through the bill, and its grooves spring open on contact with nectar, drawing the liquid in. The tongue functions as a tiny elastic pump. Even something as familiar as a hummingbird can reward a fresh look at how it actually works.

## Why a hummingbird?

I chose the hummingbird because it captures something I had rediscovered in my own work: the pleasure of being able to move quickly, change direction, and do a surprising amount without carrying a lot of weight.

There is another reason it makes an appropriate mascot for this book. A hummingbird may look effortless in flight, but its agility depends on highly specialized anatomy and an expensive metabolism. The bird isn't simple. Its complexity has a job.

Software can benefit from the same distinction. Some complexity buys us capabilities we need; some is baggage we have grown accustomed to carrying. The trick is learning to tell the difference.

---

# About the Author

Christopher Robison has been working professionally in software since 1996. His career has taken him through Internet service providers, early web startups, online securities trading, biotechnology, digital advertising, and transportation. Along the way, he has built software for small companies and large organizations, managed engineering teams, and worked on advertising systems serving more than a billion impressions a day. He has served as CTO of D. Harris Tours, where software has the rather tangible job of getting people and buses to the right places.

After years of building applications with successive generations of web frameworks, he rediscovered how much he enjoyed developing directly against the browser platform. He created [LARC](https://larcjs.com/), an open-source toolkit for composing web applications using standard browser technologies, and is the author of *Learning LARC* and *Building with LARC*. His other projects include a browser-based game engine, multimedia tools, and software for running live music venues.

Christopher lives in San Francisco and has a particular weakness for making machines that make things. His projects outside software include building 3D printers, a laser cutter and engraver, and a 3D scanner from repurposed video game hardware.

More of his work can be found at [github.com/chrisrobison](https://github.com/chrisrobison).

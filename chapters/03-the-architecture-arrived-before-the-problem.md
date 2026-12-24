## Chapter 3: The Architecture Arrived Before the Problem

After fighting the WebObjects setup at Food.com in 1998, we decided to move off it and rebuild on Java.

On paper, the migration sounded progressive and forward-looking. We leaned hard into JavaServer Pages (even though the JSP specification wasn't finalized yet) and layered on a framework whose name I can't even remember anymore. Every piece of the system got wrapped in clean abstractions, future-proofed layers, and architectural ceremony designed for scale and flexibility we hadn't earned yet.

Two years later, the company shut down. The Java rewrite was still unfinished.

We hadn't failed because the team couldn't code, or because ordering food online was an unsolvable computer science problem. We failed because we over-architected everything. The architecture arrived long before the working software ever had a chance to catch up, and it kept growing until the business ran out of runway.

Decades later, the names of the tools have changed, while the habit is alive and well. Projects still start by choosing a stack, a folder taxonomy, a build pipeline, and three layers of indirection before anyone has nailed down what the software actually needs to do.

### Architecture by default

Standardization inside a company has real benefits. Operations teams want predictable deployments. Engineers want shared auth, shared logging, and familiar test setups instead of reinventing them on every repo. Nobody wants four internal teams maintaining four incompatible ways to sign in the same employee.

The trouble starts when sensible consistency hardens into a rule with no escape hatch.

Say your organization runs its flagship application on a heavy component framework. Next quarter, someone needs a straightforward public marketing page with product info, an inquiry form, and a bit of interactive validation. If reusing the flagship stack genuinely gets a solid page shipped faster because the team already has the components and CI wired up, go ahead. If the same page could live happily as plain HTML, a clean stylesheet, a tiny script, and one form endpoint (no build pipeline or framework upgrades), the team should be allowed to make that call too.

Pre-selecting every layer upfront warps how a team even *thinks* about requirements. Instead of talking about what users need, every conversation immediately collapses into the vocabulary of the stack. Someone sketches a small screen; the room immediately debates which global store holds its state. Someone describes a second page; the room debates client-side routing. Someone asks for a simple business action; someone else scaffolds a controller, a service interface, a repository abstraction, and a factory to instantiate the repository.

Sometimes you genuinely need those layers. Sometimes the business action is one SQL query.

### Follow the incentives

Nobody wakes up wanting to make their job harder, so why does over-engineering win so often? Because the incentives around software development rarely reward restraint.

Developers learn what shows up in job postings, build with what they've learned, and hire people who know the same tools. Conferences, tutorials, cloud vendors, and package ecosystems reinforce the loop until an optional stack starts feeling compulsory.

Résumés tilt the board even harder. You get clear, legible credit for wrangling a sprawling stack: distributed queues, micro-frontends, custom build pipelines, multi-package monorepos. Try putting *"deleted 40,000 lines of glue code and replaced a framework app with three HTML files"* on a résumé and watching a recruiter figure out which checkbox to tick. Navigating complexity looks like seniority; preventing complexity looks invisible.

Hiring plays a role too. Managers like popular frameworks because they believe any new hire can hit the ground running. There's truth to that, up to a point. Even with a familiar framework, a new engineer still has to learn the business domain, your APIs, your data model, and the quirks of your specific codebase. Adding an extra framework layer only helps onboarding if it actually shrinks the total surface area a newcomer has to master, not if it adds a fifth layer of rules on top of the other four.

The last thing I want is for simplicity itself to turn into a résumé badge. The day that happens, someone will launch a twelve-week Simplicity Bootcamp with certification exams, and we'll be right back where we started.

### A little architectural subversion

What if you're not the CTO? Most engineers don't get to choose their company's technology stack. You inherited a React or Vue application, a prescribed deployment pipeline, and a design system somebody spent three years building. You're going to be working in that environment on Monday morning, whatever you think of this book.

Good. There's plenty you can do on Monday morning.

You don't need to replace a stack to change the way it gets used. Take the next feature you're assigned and look at the problem before reaching for another abstraction. Maybe a component only needs a bit of state that can live locally. Maybe an existing browser API can do the job of a proposed dependency. Maybe an ostensible performance problem is six lines of CSS away from disappearing. Solve it in a way that fits the codebase you have, then let your colleagues review the result.

If you're looking for a place to start, I'd try the following:

1. **Look for a small, reversible win.** Choose a task already on the backlog. A single form, layout, request handler, or display component makes a much better experiment than half the application.
2. **Work within the existing architecture.** Keep the approved framework, public contracts, design system, tests and deployment process. Write the smallest change you can justify. Don't introduce a private alternative stack in the corner of the repo.
3. **Compare the actual behavior.** Will the simpler version satisfy the same requirements, accessibility expectations, browser support and edge cases? Does it improve the code, the bundle or the debugging experience? Measure what matters and include what you lose.
4. **Make the benefit visible.** A pull request that removes an unnecessary listener, avoids a package upgrade, or replaces a fragile layout helper with straightforward CSS is a better argument than a slide deck about the evils of frameworks. Explain the reason in the review so the next developer knows what happened.
5. **Make the winning pattern reusable.** If the approach holds up, share it in the team's component library, reference implementation or engineering guidelines through the normal review process. Let it become the easy default for the next person.

I like to think of this as subversive engineering in the most constructive sense. You're challenging a habitual solution by shipping something that works, without demanding that everyone adopt your philosophy first. Review, security, accessibility and team boundaries still apply. Those constraints are part of the problem to solve, not obstacles to sneak around.

If a shared dependency is required by company policy or used in lots of other places, you may not be able to remove it from the application. That's fine. Avoiding an additional layer in a new feature is useful even if the dependency graph doesn't change. A simpler component is still a simpler component.

If your coworkers like the result, they'll start asking whether other features could benefit from the same approach. That's how the stack accumulated in the first place: one reasonable decision at a time. It can evolve in the other direction the same way.

You don't have to sell a revolution. A good pull request will do.

### Let the problem dictate the shape

The browser hosts wildly different kinds of software, and forcing all of them into one template is how you end up with absurd architectures.

A documentation site is built around documents, links, headings, and search. HTML already models it natively. A live telemetry console is built around incoming events. A game is a simulation loop. A media editor revolves around a timeline document even though its UI looks like a desktop studio. Back-office admin tools revolve around records, forms, permissions, and transactions.

When the UI drives the domain model from day one, regardless of the tool you chose, the domain can get twisted around tabs, modals, sidebar cards, and view state. Next quarter, the UI gets redesigned and half the code breaks.

Start with the durable concepts instead. In a food-ordering system or a venue-booking app, the real backbone is orders, menus, venues, events, payments, and the state transitions between them. Those concepts shouldn't care whether today's interface is server-rendered HTML, a set of native web components, or a mobile app. The UI is just a projection of the domain.

### Planning vs. guessing

One bad way to read this book is to conclude that you should never plan ahead: just throw an HTML file in a directory, wing everything, and call the resulting mess "progressive complexity."

That will burn you fast.

If you're building a multi-tenant platform where twenty companies share a service, data isolation, authorization, migrations, backups, and failure handling are load-bearing walls. You design those upfront, because patching tenant isolation into a live database after a data leak isn't "staying agile." It's negligence.

The filter I use is **reversibility**:

- **Cheap to change:** button styling, local component structure, whether a list filters client-side or server-side, how a single view updates. Don't burn weeks debating these; pick the simplest thing that works and move.
- **Expensive to change:** database tenancy boundaries, authoritative data ownership, public API contracts, security models, and deep framework lock-in where a library's types, routing, and state primitives leak into every file. Spend real engineering time here before writing code.

Notice where heavy frameworks sit on that spectrum. People call them "just a UI layer," yet once a framework's conventions dictate your routing, state, file layout, styling, and testing, pulling it back out is a full rewrite. Treat that commitment with the same gravity you give a database schema.

### A better project kickoff

Next time a project starts, hold off on picking the stack for one afternoon and walk through these eight questions first:

1. Who is using this, and what are they actually trying to get done?
2. What core operations does the system have to support?
3. Where does the authoritative data live?
4. What breaks when the network drops, an upstream service stalls, or a user sends garbage?
5. Which web standards and existing systems already cover parts of this, given the browsers and devices we support?
6. What functional or organizational gaps are left?
7. Which options close those gaps at the lowest total cost? Include the native platform, focused libraries, and a full framework where appropriate.
8. What concrete evidence would make us revisit those choices?

Once those answers are on the table, talk about the stack. You may discover entire layers of the standard setup have nothing left to justify them. Or you may find that a framework the team already knows is the sensible choice. Either result is useful, because you can explain it.

Getting working software in front of real users early teaches you ten times more than an architecture diagram ever will. Unlike a two-year rewrite on an unfinished spec, it actually ships while the company is still open.

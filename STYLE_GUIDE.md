# Style Guide & Revision Plan — *The Unnecessary Stack*

## Voice Target
Dry, candid veteran engineer — matching the strongest passages of the Introduction:
- Conversational, understated humor ("useful for winning pub trivia than finding employment", "go home early because the problem is solved").
- Grounded in lived engineering experience: specific failures, real trade-offs, actual code and tools.
- Direct point of view. Say what you believe, explain why, and trust the reader to be an adult.

## Anti-Slop Rules
1. **Kill the "Not X, but Y" tic.** Rarely use negative-parallelism constructions ("This is not X. It is Y." / "Neither A nor B, it is C."). State what a thing *is* directly.
2. **Stop preempting every pedantic objection.** Do not pad every claim with "Good engineers use frameworks" or "Don't roll your own crypto." State each major caveat *once* in the chapter where it genuinely belongs, then move on.
3. **No README voice.** Never write "the repository documents," "the change notes record," or "the public documentation describes" about Christopher's own software. Write from inside the build.
4. **No placeholder SaaS abstractions.** Replace generic "bus scheduling" / "order management" / "seating estimator" filler with real projects, real career incidents, or one cohesive recurring example where useful.
5. **Break the assembly-line template.** Do not start every chapter with a folksy metaphor or end every section with a standalone 6-word mic-drop sentence. Vary structure, section lengths, and endings.
6. **Watch LLM filler words.** Cut overuse of *meaningful, particular, remarkably, genuinely, appropriate, considerably, substantially, rather, distinct*.
7. **Zero fabricated facts or stories.** Every war story, anecdote, date, and metric comes directly from Christopher or from reproducible code/tests run in this workspace.

## Chapter Ownership & De-Duplication Map
To prevent recycling the same five ideas across 14 chapters, each chapter owns one distinct territory:

- **Introduction** — Personal confession, career arc, why walking away felt lighter, what the book is about. *(Polish lightly; keep Christopher's voice intact, trim AI-sounding transitions in the back half.)*
- **Ch. 1: The Industrialization of Hello World** — How web tooling snowballed from real historical gaps into mandatory ceremony; what a modern zero-ceremony starting point actually looks like.
- **Ch. 2: The Complexity Budget** — Essential vs. incidental complexity (owned here, not re-explained in 5 other chapters); the single clear home for "don't roll your own crypto/accessibility/auth"; making trade-offs explicit.
- **Ch. 3: The Architecture Arrived Before the Problem** — Organizational incentives, resume-driven stacks, irreversible vs. reversible choices, matching architecture to the problem's real shape.
- **Ch. 4: The Browser Is the Platform** — Concrete tour of what the browser actually ships today (HTML, CSS, ESM, Web Components, storage, workers, audio/graphics) and where its real walls are.
- **Ch. 5: Source Code Should Run** — Executable source, dev vs. production build boundaries, import maps, JSDoc/`tsc --noEmit`, real caching/deployment mechanics.
- **Ch. 6: Dependencies Must Earn Their Keep** — Real dependency math, boring vs. invasive dependencies, adapter boundaries, actual small-utility vs. library tradeoffs.
- **Ch. 7: Small Pieces, Loosely Coupled** — Real component contracts, separating domain logic from DOM, avoiding God-components, real code walkthrough.
- **Ch. 8: What a Car Taught Me About Web Applications** — CAN bus to PAN bus, `EventTarget`/custom bus mechanics, real pitfalls (synchronous dispatch, hidden coupling, stale state, lifecycle cleanup).
- **Ch. 9: Complexity on Demand** — Evolving a real system step-by-step, deleting code, real performance/accessibility/security tradeoffs, SSR vs. client, scaling across teams.
- **Ch. 10: Software That Outlives Its Tools** — Software archeology, open formats, data portability, designing for a maintainer five years from now.
- **Ch. 11: Measuring the Weight** — An actual, reproducible head-to-head comparison (built and measured, not hand-waved) plus honest reporting of where browser-native wins and where it loses.
- **Ch. 12: From Ideas to Real Applications** — First-person, warts-and-all engineering stories of LARC, GX, Qew Studio, and Backstage.
- **Ch. 13: AI and the End of One-Size-Fits-All Software** — How LLMs change build-vs-buy economics, how AI also amplifies stack bloat, bespoke role-specific UIs, what engineering judgment remains ours.
- **Ch. 14: A Manifesto for Browser-Native Development** — Crisp, punchy closing principles and a concrete challenge—not a padded recap of Chapters 1–13.

## Revision Status
- [x] Introduction
- [x] Chapter 1 — The Industrialization of Hello World
- [x] Chapter 2 — The Complexity Budget
- [x] Chapter 3 — The Architecture Arrived Before the Problem
- [x] Chapter 4 — The Browser Is the Platform
- [x] Chapter 5 — Source Code Should Run
- [x] Chapter 6 — Dependencies Must Earn Their Keep
- [x] Chapter 7 — Small Pieces, Loosely Coupled
- [x] Chapter 8 — What a Car Taught Me About Web Applications
- [x] Chapter 9 — Complexity on Demand
- [x] Chapter 10 — Software That Outlives Its Tools
- [x] Chapter 11 — Measuring the Weight
- [x] Chapter 12 — From Ideas to Real Applications
- [x] Chapter 13 — AI and the End of One-Size-Fits-All Software
- [x] Chapter 14 — A Manifesto for Browser-Native Development

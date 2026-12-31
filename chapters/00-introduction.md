# The Accidental Stack
## How Software Got Complicated and What We Can Do About It

**Christopher Robison**

---

## Introduction: The Weight We Forgot We Were Carrying

I have a confession to make: I used to be pretty good at installing software so that I could write software.

There were package managers to manage, packages to configure, configuration files to configure the packages, and occasionally another package whose entire purpose was to make the configuration of the other packages less unpleasant. At some point, I would be permitted to write the application.

I was accustomed to all of this. Most of us were. Having a complicated build toolchain was just how modern software development worked.

Then I stopped, not because I was new to web development or hadn't bothered to learn the current tools. I've been working in software since the 1990s. I've built applications using React, React Native, Angular (both generations of it), Vue, and a collection of frameworks whose names are probably now more useful for winning pub trivia than finding employment. I've built software for startups and large organizations, and I've managed the teams responsible for building it. I've worked on everything from online securities trading to pet cloning to advertising systems serving more than a billion impressions a day.

I understand why frameworks exist. I've benefited from them. I am grateful that they existed when I needed them. But I was also feeling frustrated at the state of most modern development stacks. Your development environment shouldn't be more complicated than the app you're building. A small app shouldn't need 38MB of supporting code before you can build it.

So when I decided to build applications directly on the web platform using standard HTML, CSS, JavaScript, native browser APIs, and as few dependencies as possible, something unexpected happened. I didn't feel as though I had given something up. I felt lighter, like a weight had been lifted off my shoulders.

The experience reminded me of the early web, when the distance between an idea and a working application could be measured in minutes. You wrote a file. You loaded it in a browser. Something happened. If it didn't, you opened the source and found out why.

Except today's browser is far more capable than the ones I started with. We can build encapsulated web components, import native modules, persist structured data locally, run background computation in workers, hold open bidirectional network connections, synthesize audio, render WebGL graphics, and run applications offline. You can build a surprising amount with the platform alone.

The tools we built around the browser tell a different story. They were answers to the browser we had at the time, and many of the answers were excellent. jQuery spared us from writing different code for different browsers. Module loaders let us organize large applications without tangling script tags. AngularJS and React gave us ways to manage a changing interface that had become too complicated to keep synchronized by hand.

Meanwhile, the platform changed beneath those tools, and our defaults didn't keep up.

That's what I mean by *the accidental stack*. Nobody sat down and designed the whole thing. We solved one problem, then another, then a third. Each solution made sense in its own context. Some became less necessary as the native platform matured; others grew into valuable tools on their own terms. Their combination became our default, often before anyone asked what the next application required.

I began to wonder what we'd choose if we were making those decisions fresh, with the browser we have today instead of the browser we remember.

### Keep your frameworks if you chose them

I have no interest in replacing one mandatory way of building software with another.

Frameworks buy a lot: a shared vocabulary across teams, tested ecosystems, familiar onboarding paths, declarative rendering for complicated interfaces. There are projects I would still happily build with one. Good engineers also occasionally write a seventy-line JavaScript file and go home early because the problem is solved.

What matters is knowing *why* a tool is in the repo. If you finish this book, take a fresh look at the native platform, and decide React is exactly what your next project needs, I'd consider that a good outcome.

What bothers me is the absence of a decision. A new project starts, and before anyone has written down what the software needs to do, we've already installed a framework, a dependency graph, a dev server, a compiler pipeline, and a handful of scripts to keep them from fighting. The architecture arrives before the problem.

### Spending the complexity budget

Every application brings unavoidable difficulty from the business, the users, and the edge cases you're paid to solve. Everything you stack around that work, from abstractions and runtime libraries to build pipelines, config files, and deployment glue, is complexity you *chose* to add. Some of it pays for itself many times over. A solid database or a well-scoped library can swallow whole categories of misery so you don't have to.

Treating that added complexity as free is where teams get burned. Every dependency is a long-term maintenance agreement, every abstraction is another layer to peel back when it leaks, and every build step puts a translation between what you wrote and what broke in the browser. Chapter 2 lays out how to budget for complexity the same way you budget for latency or cloud spend.

### What this book covers

I'm not pitching a new framework, and you don't need to adopt any library I've written to get value out of these pages. The premise is simple: evaluate the problem, evaluate the browser as it exists now, and choose what else you need. Keep source runnable whenever practical, compose small independent pieces around clean contracts, and treat any new layer as a decision with a cost and a benefit. We'll look at what our familiar tools originally solved, which of those capabilities the platform has acquired, and what still makes the tools worth using.

I arrived at this approach by building things with it: a browser-native component bus (LARC), a vanilla JS and WebGL game engine (GX), a declarative timeline runtime for animated media (Qew Studio), and a live-venue operations platform (Backstage). Four very different problems, all built on the same bias: start with the platform, keep the pieces small enough to hold in your head, and let the problem pull in complexity instead of pre-installing it.

I've also written two companion books, *Learning LARC* and *Building with LARC*, for readers who want a deep dive into that specific architecture. This book stands on its own. If you never touch LARC, fine. The goal is to give you more freedom in how you build, not hand you another dependency.

### Why AI changes the math

For most of my career, pulling in a heavyweight library for a narrow job made economic sense. Even if you only needed five percent of what it did, installing it was cheaper than paying an engineer for two weeks to write and test a small replacement.

AI-assisted coding shifts that math. Writing a focused, well-tested hundred-line module is much cheaper now, while carrying and debugging a big dependency tree is just as expensive as it ever was. At the same time, coding models make it alarmingly easy to churn out layers of boilerplate architecture faster than anyone on the team can read them. We'll get into that in Chapter 13.

### Making software fun again

At the end of the day, I want building software to feel fun again. That means spending your afternoon on the problem you sat down to solve instead of wrestling with the tooling required to compile a button.

You'll probably disagree with some of the calls I make in these pages. Good. Architecture is tradeoffs, and half the point of this book is to give you the ammunition, and the nerve, to ask "do we need this?" the next time someone tells you a stack is just how things are done.

The best part of this job is still making something work that didn't exist yesterday. Everything else is supposed to help.

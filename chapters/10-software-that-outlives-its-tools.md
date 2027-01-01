## Chapter 10: Software That Outlives Its Tools

Work in software long enough and you end up doing digital archeology.

You pull down a project that solved a simple, well-understood problem and then spend two days trying to resurrect the dead civilization of runtimes, package managers, and build plugins required just to see it run.

Think about what made it through in Chapter 1. The Perl from 1997 ran with minor fixes, Clonesoft lost only its Flash animation, and the Ouija board's JSON files were fine even while the app around them wasn't. Standards and plain data hold up. Plugins and specific runtime versions are where I've been bitten.

You can't freeze the world around your software. Operating systems tighten security, APIs retire, hardware moves on. You *can* design so your work survives the tools you used to build it.

### Standards outlast products

A single vendor's library or runtime lives on that vendor's roadmap. When priorities shift, Flash gets retired, or a framework drops a major version and rewrites its mental model, everyone downstream pays the bill.

Web standards move slowly, sometimes maddeningly so, and I've come to love them for it. URLs, HTTP, semantic HTML, CSS, ES modules, JSON, and standard DOM events don't belong to one company. Dozens of implementations and billions of pages depend on them continuing to work. Building your boundaries out of standards doesn't guarantee immortality, yet it shifts the odds dramatically in your favor.

![How standards proliferate: there are 14 competing standards, someone resolves to create one universal standard, and soon there are 15.](../docs/images/xkcd/927.png)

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

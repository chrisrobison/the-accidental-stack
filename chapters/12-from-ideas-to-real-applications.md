## Chapter 12: From Ideas to Real Applications

Every architecture looks clean inside a three-button tutorial. The real test is whether the same ideas hold up when you build real software with real quirks, deadlines, and blind spots.

Over the past few years, I've pushed this browser-native approach across four very different projects: a component communication architecture, a composable game engine, a declarative multimedia runtime, and a live-venue operations platform. None of them are perfect, and they're at different levels of maturity. Here is why I built each one, how it's put together, and where the rough edges still live.

### LARC: an alternative for composing browser-native components

LARC grew straight out of a simple frustration: I wanted a structured, practical way to build serious web applications without automatically reaching for React or Vue every time I opened a new directory.

Once the convertible-top CAN bus project (Chapter 8) gave me the mental model, the centerpiece became the **PAN** (Page Area Network) bus, a small shared messaging layer that lets native Web Components, services, and stateful modules coordinate around explicit domain topics while keeping everything else plain HTML, CSS, and ES modules.

What I like most about this design is coexistence. You don't have to blow up an existing React app or server-rendered site to try it. A custom element with a clean DOM contract can sit right inside an existing page, letting you build new features or replace aging ones without betting the company on a rewrite.

I eventually wrote two full companion books on it, *Learning LARC* and *Building with LARC*. Writing hundreds of pages about "simplicity" is its own kind of irony, and it highlights an honest truth: a lean execution model doesn't shrink your business domain. State ownership, routing, offline caching, and debugging still need real discipline. Left undocumented, a message bus can hide dependencies just as badly as any framework. That is why LARC only earns its place if you pair it with clear topic contracts and tracing.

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

Building five different games on one engine also taught me where generalization hurts. When I added layer compaction globally, it subtly broke *Gold Fever*'s prospecting balance, so it had to become opt-in. Optimization passes that sped up one game slowed down another. And writing directly against WebGL means owning real graphics plumbing yourself. That is a worthwhile trade for a focused family of games, and a terrible idea if what you actually need is a general-purpose 3D engine like Godot or Unreal.

*Project:* [GX source](https://github.com/chrisrobison/gx) and [playable games](https://chrisrobison.github.io/gx/)

### Qew Studio: CURTV, "Film Day at School," and safe multimedia

Qew Studio started when I was helping a friend launch a 24/7 broadcast channel for his video content. He wants to be the next MTV.

I built **CURTV** (pronounced *"See-Your-TeeVee"*, at [curtv.com/crvideo/channels](https://curtv.com/crvideo/channels)). We didn't want to burn live-streaming servers and bandwidth when nobody was tuned in, so I designed it as a scheduled broadcast illusion: every channel follows a timetable, and the instant you tune in, the player jumps to the exact playback offset where the broadcast *should* be right now. Everyone watching sees the same moment together, giving you the feel of an always-on cable channel at a fraction of the infrastructure cost.

Then I started putting together additional channels of my own using public-domain footage from the Internet Archive, including **"Film Day at School,"** playing the kind of old educational movies hungover teachers used to roll out on the classroom AV cart.

That's where I hit an unexpected wall. Those old films all had wildly different running times. To pad them out and make the lineup feel fluid and programmed like real television, I needed simple bumpers and intermission cards: a background image, a looping audio track, and a bit of animated text on screen.

I was genuinely surprised to find there was no standard, human-readable way to describe that. Your choices jumped straight from hand-coding raw HTML all the way to heavyweight tools like PowerPoint or After Effects.

That itch connected straight back to a huge pain from my years in ad tech at **Mediaplex / Conversant**. One of our biggest recurring headaches was malicious JavaScript getting smuggled inside uploaded rich-media ad creatives. Even back in the Flash era, I'd wished for a human-readable, composable, declarative format for multimedia presentations: a format where a creative is built from a clean timeline definition with **no arbitrary code executed**.

That became **Qew Studio**. A Qew project describes clips, timing, audio, and layout in plain, readable text. A small compiler turns that text into a timeline representation that the player renders, completely separate from the visual studio editor. Swap the editor or rewrite the renderer, and the creative work itself stays intact and readable.

Qew also illustrates a practical boundary around "no build": during development, I serve the ES modules straight off disk, while a small build script bundles a dependency-free single-file player for anyone who wants an easy drop-in embed. Heavy offline video rendering sits cleanly behind optional browser/FFmpeg paths instead of bloating the core runtime. And a custom declarative format isn't automatically immune to abuse. The parser, renderer, and asset-loading rules still need strict security boundaries.

*Project:* [Qew Studio source](https://github.com/chrisrobison/qew-studio) and [web examples](https://chrisrobison.github.io/qew-studio/)

### Backstage: ordinary infrastructure for live-venue operations

Live music venues run on messy, intertwined workflows: an inquiry comes in, turns into a booking, becomes an event with contracts and production specs, runs through doors and soundcheck, and ends in financial settlement.

For **Backstage**, I wanted the technology stack to stay aggressively ordinary so all my attention stayed on that business spine: a PHP backend serving JSON endpoints, MySQL/MariaDB storing the records (the boring database I argued for in Chapter 6), and a browser-native HTML, CSS, and Web Components frontend wired together with a pinned PAN module.

Because the API boundary stays clean, a compact mobile door-check view and a dense office booking dashboard can share the exact same backend rules without sharing a bloated single-page shell.

Backstage is still a working prototype, and building it reinforced an important humility check: stripping out a frontend build pipeline doesn't magically solve backend operations. Even in local testing, a fresh demo database needed migrations applied before one of the public event pages would load, and production-grade auth, payments, and multi-tenant isolation still demand hard, careful engineering regardless of how clean your JavaScript is.

*Project:* [Backstage source](https://github.com/chrisrobison/panic-backstage)

### The thread connecting all four

These are four completely different domains: a component bus, a multi-view WebGL game engine, a declarative TV-bumper and animation language, and a live-venue booking platform. Every one of them rests on the same habit: keep the core contracts small, keep the data readable, evaluate what the platform can already do, and pay for complexity where it helps. They show that this path can work for several real applications. They don't settle which stack you should choose for yours.

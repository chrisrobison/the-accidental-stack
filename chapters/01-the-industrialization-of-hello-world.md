# Part I: How We Lost Our Way

## Chapter 1: The Industrialization of Hello World

The project that finally broke my patience with modern web stacks was a virtual Ouija board.

I built it as a fun way to experiment with AI integrations. The backend ran on Node (in hindsight, it probably should have been Python) and prompted an LLM to play the role of a spirit, replying in short phrases suited to the era it had lived in. If you weren't talking to anyone yet, or if you asked to reach someone else, it invented a spirit on the spot (name, backstory, birth and death dates) and stayed in character while a virtual planchette slid across the screen to spell out the answers. It also saved each spirit's profile and conversation history to JSON files on disk, so you could summon a spirit you'd spoken with before and pick up right where you left off. Midway through tinkering, I realized I could run a small model directly in the browser with WebLLM, so I built a client-side path for that too.

Everything worked great the last time I played with it.

Six or eight months later, I came back to the repo. Nothing had changed in my code, and yet the whole thing was broken. Packages had been deprecated out from under it. The version of Node it expected wasn't installed anymore. The plain JSON files full of spirits and old conversations were still sitting there untouched, completely readable. It was the surrounding machinery that had collapsed. Getting a small, working project back to the point where it would even start took far longer than it had any right to.

It had rotted in less than a year just sitting on disk.

That stuck with me because I know software doesn't have to age like milk. I have code I wrote in 2010 that is still running in production sixteen years later. I still have Clonesoft, a pet-cloning application I built in 2004, and every bit of it still works except the Flash process visualization, which died when the proprietary plugin around it did. I even have the control center and signup apps I wrote for Slip.Net back in 1997. Nearly thirty years on, getting them running in a modern environment took only minor tweaks where Perl's database access had moved on.

Code from 1997 survived three decades. A playful Ouija board built on the modern JavaScript toolchain couldn't survive eight months.

Something in how we assemble software has gone sideways.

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

It has an interface, user interaction, state in the DOM, and an accessible live region. It won't win any design awards, and as soon as it grows you'll want separate modules, component boundaries, tests, a local HTTP server, and maybe (once real numbers justify it) a production bundler.

None of that is required to say hello. Better yet, come back to this file in eight months or eight years, and it will still run without asking you which version of Node you have installed.

### How an accidental stack accumulated

The modern frontend toolchain didn't appear out of thin air. For a long stretch of the web's history, it solved real pain.

Browsers disagreed wildly on basic DOM and CSS behavior. JavaScript had no native module system, so organizing a large codebase meant concatenating files in fragile global order. CSS had no real layout engine for application UIs and no native encapsulation. If you wanted to use JavaScript syntax unsupported by the browsers you had to serve, transpilation was often the practical answer.

Frameworks and build tools filled those holes and let teams build ambitious apps the raw browser couldn't comfortably support.

Then the platform quietly caught up.

JavaScript got standard ES modules. Browsers shipped Custom Elements and Shadow DOM. CSS grew Grid, Flexbox, custom properties, and container queries. Fetch, IndexedDB, Web Workers, WebSocket, Web Audio, and WebGL matured into standard, dependable APIs. Even running an LLM in the browser became possible.

The surrounding toolchain didn't automatically shrink as those gaps closed. Why would it? Millions of production apps, hiring pipelines, tutorials, libraries, and SaaS businesses were already built around it. Engineering has enormous inertia. A tool might have acquired new responsibilities in the meantime, or a team might still support older browsers. Equally, an old workaround may now be present solely because the starter template was copied from the last project.

That's the accumulated stack I want us to examine. The historical question is what a layer gave us when we adopted it. The engineering question is what it gives us today. Chapter 4 puts some of the most familiar examples side by side.

### The four bills every abstraction sends you

Whenever you drop a library, framework, or build tool into a project, it may save you real time on day one. Count that win honestly. Then count the four bills that arrive alongside it:

**Acquisition cost.** Installing it, wiring up its config, reconciling peer dependencies, and getting your editor, CI, and deployment pipeline to agree on how it runs.

**Cognitive cost.** Everything a developer has to learn and keep in working memory just to use the tool correctly, and how much of that knowledge evaporates the day the tool falls out of fashion.

**Operational cost.** Bandwidth, memory, CPU, build minutes, and runtime failure modes. Every extra layer between your code and the browser is one more place a deploy can stall or a bug can hide.

**Ownership cost.** What happens eight months or five years down the road. Upgrades, breaking releases, security patches, abandoned maintainers, Node version drift, and the eventual cost of ripping it out.

Ownership cost is the one that ambushed my Ouija board. On day one, pulling in a pile of packages felt effortless. Eight months later, the bill came due all at once.

### The hundred-megabyte Hello World

You've probably run a generator for a brand-new web project and watched it pull down a hundred megabytes of `node_modules` just to print a welcome screen.

To be fair, a massive `node_modules` directory doesn't automatically mean a massive browser bundle. Dev tooling stays on your machine, and a good bundler can tree-shake a lot of dead code before anything hits the wire. Those are separate numbers and worth keeping straight.

Disk space isn't the real issue anyway. Storage is cheap. What isn't cheap is the living ecosystem sitting inside that folder: hundreds of transitive packages with their own release schedules, breaking changes, deprecations, and runtime assumptions. You now own the care and feeding of a miniature operating system just to edit a webpage.

If your application genuinely needs what that system provides, pay the price with your eyes open. If it's only there because every starter template ships with it, you're carrying dead weight before the hike has even started.

### Keep your source close to the browser

The thing I missed most during my framework-heavy years, without even realizing it until I got it back, was *observability*.

When you write browser-native code, the file in your editor is the file the browser runs. When something misbehaves, you open DevTools, look at the actual DOM, set a breakpoint in the exact module you wrote, inspect the network request, and trace a real DOM event. There's no transpiled output to mentally reverse-engineer, no framework scheduler hiding why a render fired twice, no source map that drifted out of sync with the line numbers.

Source maps recover the connection between authored and generated code, and framework devtools can give you valuable visibility into component state and rendering. In simple browser-native applications, the ordinary browser tools already let you trace the code you wrote without that translation layer. On a complicated application, the additional inspection tools may be a real advantage.

You can still optimize for production later: minify, compress, fingerprint assets, or bundle when measurements show a real request waterfall. Just keep delivery optimizations separate from whether your source code can run while you're working on it.

### A better first question

Before your next project starts, try running a quick thought experiment. Strip away every tool the industry assumes you're supposed to install, and write down what the application itself actually has to do.

Look at what the browser already gives you for those requirements. Mark the real gaps in front of you, not the hypothetical ones you might hit if the app grows tenfold next year. Pick tools that close those gaps, and leave the rest in the registry.

You might still end up reaching for a framework or a bundler. If you do, at least you'll know why it's there and what it's worth to you when you open the repo again next year.

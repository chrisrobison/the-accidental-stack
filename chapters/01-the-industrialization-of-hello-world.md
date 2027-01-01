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

![A hopelessly tangled diagram of Python installations and paths. Caption: my Python environment has become so degraded that my laptop has been declared a Superfund site.](../docs/images/xkcd/1987.png)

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

It has an interface, user interaction, state in the DOM, and an accessible live region. It won't win any design awards, and as soon as it grows you'll want separate modules, component boundaries, tests, a local HTTP server, and maybe a production bundler once measurements justify one.

None of that is required to say hello. Better yet, come back to this file in eight months or eight years, and it will still run without asking you which version of Node you have installed.

### How an accidental stack accumulated

Nobody built the modern frontend toolchain out of spite. For a long stretch of the web's history, it solved problems that really hurt.

Browsers disagreed constantly on basic DOM and CSS behavior. JavaScript had no native module system, so organizing a large codebase meant concatenating files in fragile global order. CSS had no proper layout engine for application UIs and no native encapsulation. If you wanted to use JavaScript syntax unsupported by the browsers you had to serve, transpilation was often the practical answer.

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

Source maps and framework devtools close much of that gap, and on a complicated application they can be a real help. In a simple browser-native app, the ordinary browser tools are enough to trace the code you wrote.

### A better first question

Before your next project starts, try running a quick thought experiment. Strip away every tool the industry assumes you're supposed to install, and write down what the application itself has to do.

Look at what the browser already gives you for those requirements. Mark the gaps in front of you, not the hypothetical ones you might hit if the app grows tenfold next year. Pick tools that close those gaps, and leave the rest in the registry until you actually need them.

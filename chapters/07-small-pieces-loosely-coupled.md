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

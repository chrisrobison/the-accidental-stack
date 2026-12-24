# Part III: Composing Software

## Chapter 7: Small Pieces, Loosely Coupled

Everybody in software claims to love modularity. The hard part is drawing the boundaries in the right places.

Splitting a ten-thousand-line app into a hundred files doesn't automatically make it modular. If forty of those files mutate the same shared state object, depend on mysterious initialization order, and can't be tested without booting the entire application, you haven't built a modular system. You've just spread a monolith across more folders.

A real component earns its boundary when it has one recognizable job, a clear public contract, and enough independence that you can understand it or rip it out and replace it without rewriting the neighbors around it. That is equally true of a native custom element, a React component, or a server-rendered template.

### Separate the domain from the DOM

Take a live-venue schedule showing a sound engineer's upcoming shows. A `<show-list>` component might accept a list of show summaries, render them cleanly, and emit an event when the user picks one. It shouldn't know or care whether picking a show opens an editor, loads a stage plot, or triggers a print sheet.

Notice the line being drawn there: the *component* renders shows and reports user intent. It does **not** own the authoritative show data, the pricing rules, or the conflict checks.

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

The folder names don't matter; the **direction of dependency** does. `settlements.js` must never import `booking-editor.js`. The UI calls into domain and service modules, never the other way around. That way your business rules run in Node tests in milliseconds, and when you later build a compact mobile view for door staff alongside an office dashboard, both interfaces share the exact same rules underneath.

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

A few small details here do heavy lifting:
- Untrusted strings go into `textContent`, never interpolated into `innerHTML`.
- Interaction relies on a native `<button type="button">`, so keyboard focus and activation work out of the box.
- Callers listen for `event-select` without reaching into the shadow tree or knowing anything about the internal markup.

If you later swap the internal rendering to a `<template>`, add Constructable Stylesheets, or even pull in a tiny rendering helper inside that one component, nothing outside `<event-summary>` breaks because the DOM contract stayed stable.

### Five things every component contract should answer

Whenever a component is more than a one-off helper, spell out five things, even if it's just a short comment block at the top of the file:

1. **Inputs:** What attributes, properties, or slots does it accept?
2. **Outputs:** What events does it emit, and what shape is `event.detail`?
3. **State ownership:** Which state is private to the component (like an expanded toggle or search draft) versus owned by a parent or server?
4. **Lifecycle:** What listeners, timers, or subscriptions does it spin up in `connectedCallback()`, and does `disconnectedCallback()` cleanly tear every one of them down if the element is moved or removed?
5. **Failure behavior:** What does it show if required data is missing or an upstream request fails?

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

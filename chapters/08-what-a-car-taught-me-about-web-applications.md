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

Keep your eyes open about what this tiny bus *doesn't* do. Unlike a fuller implementation like LARC's PAN bus, these twelve lines have no wildcard topic matching, no retained last values for late-joining subscribers, no request/response helper, and no built-in message inspector.

More importantly, **`dispatchEvent` runs every listener synchronously** right inside the `publish()` call. A slow listener blocks the publisher, an uncaught exception in one handler needs care, and a handler that triggers another `publish()` runs re-entrantly on the same call stack. That's completely fine for light in-page coordination as long as you know it's synchronous and don't treat it like a durable background queue.

### How to keep an event bus from turning into spaghetti

The fastest way to ruin an event-driven architecture is confusing *"no direct imports"* with *"no coupling."*

If Component A publishes a message and the app breaks unless Component B receives that exact payload, they are still coupled. The dependency just moved from an `import` line into a runtime message contract. Left sloppy, a bus turns debugging into guesswork.

Three habits keep a bus clean:

1. **Name topics after concrete domain facts, never vague verbs.** Topics named `update`, `change`, `ready`, or `data` turn your trace log into a séance. Use specific, scoped names like `booking.saved`, `booking.cancelled`, `filters.date-range.changed`, or `door.count.updated`.
2. **Document every topic contract in one place.** Write down who publishes it, the exact payload shape, and whether it announces a fact that already happened (`booking.saved`) or requests an action (`booking.save.requested`).
3. **Add a development tracer early.** A five-line wrapper in `publish()` that logs topic, timestamp, and caller in dev mode saves hours of blind hunting and immediately exposes accidental feedback loops where Component A triggers Component B, which re-publishes right back to Component A. (Just keep sensitive payloads out of production logs.)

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

A bus isn't the right hammer for every nail. A framework's built-in state and communication conventions may be more useful when most of the application already works within that framework.

If function A needs an immediate return value from function B, call function B. If a parent component wants to pass a title or theme to its direct child, use an attribute or property. If a button needs to notify its immediate parent form, a normal bubbling DOM event is clearer and more standard.

Reach for a shared bus when multiple independent parts of the screen care about the same domain events and shouldn't be wired directly to each other. Just like the CAN bus under my dashboard, it shines when you want a system that keeps working and stays open to new capabilities long after the original parts were bolted in.

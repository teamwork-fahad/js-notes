---
title: "Advanced DOM Concepts"
description: "Use fragments, templates, measurements, observers, custom events, and shadow trees to build larger interfaces."
sidebar:
  order: 11
---

## Introduction

Use fragments, templates, measurements, observers, custom events, and shadow trees to build larger interfaces.

## Definition

Advanced DOM work combines document nodes, browser layout information, and APIs that report or coordinate changes.

## Why is it required?

These tools help build reusable interfaces and react to changes efficiently while keeping content safe and usable.

## How does it work?

The browser builds the DOM from HTML and the CSSOM from CSS. It determines which boxes to render, computes their geometry during layout, then paints and composites the result as needed. A geometry change can trigger layout (also called reflow). A color change can trigger repaint. Alternating writes with geometry reads in a loop can force repeated synchronous calculation, called layout thrashing. Read geometry first and batch the writes.

## Visual diagram

```text
HTML → DOM   ─┐
              ├→ render tree → layout → paint → compositing
CSS  → CSSOM ─┘
```

## Syntax, parameters, return values, and examples

:::tip
Save each HTML block in a fresh `example.html` file and open it in a browser. Open the developer console for examples that use `console.log()`.
:::

### DocumentFragment

```javascript
document.createDocumentFragment()
```

Returns a detached fragment. Append children to it. Inserting the fragment moves its children and empties the fragment.

```html
<!doctype html>
<meta charset="utf-8">
<ul></ul>
<script>
  const fragment = document.createDocumentFragment();
  for (const name of ['HTML', 'CSS', 'JavaScript']) {
    const item = document.createElement('li');
    item.textContent = name;
    fragment.append(item);
  }
  document.querySelector('ul').append(fragment);
  console.log(fragment.childNodes.length);
</script>
```

**Expected output** — Three courses appear and the console shows `0`.

### HTML templates

```javascript
template.content.cloneNode(true)
```

`content` is a `DocumentFragment` holding inert template markup. Deep-clone it for each card, then fill and append the clone.

```html
<!doctype html>
<meta charset="utf-8">
<template><article><h2></h2><p>Beginner course</p></article></template><main></main>
<script>
  const template = document.querySelector('template');
  for (const course of ['HTML', 'JavaScript']) {
    const card = template.content.cloneNode(true);
    card.querySelector('h2').textContent = course;
    document.querySelector('main').append(card);
  }
</script>
```

**Expected output** — Two articles reuse the same markup.

### clientWidth

```javascript
element.clientWidth
```

Inner width including padding, excluding borders and any vertical scrollbar. Read the property and log its pixel value.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  #frame { position: relative; }
  #box { width: 200px; height: 90px; padding: 10px; border: 3px solid; margin-left: 12px; overflow: auto; }
  #wide { width: 450px; height: 320px; }
</style>
<div id="frame"><div id="box" tabindex="0" aria-label="Scrolling example">
  <div id="wide">Top of the box</div><p id="end">End of the box</p>
</div></div>
<script>
  const box = document.querySelector('#box');
  console.log(box.clientWidth);
</script>
```

**Expected output** — The console shows a number in CSS pixels. For size properties, compare before and after changing padding or content.

### clientHeight

```javascript
element.clientHeight
```

Inner height including padding, excluding borders and any horizontal scrollbar. Read the property and log its pixel value.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  #frame { position: relative; }
  #box { width: 200px; height: 90px; padding: 10px; border: 3px solid; margin-left: 12px; overflow: auto; }
  #wide { width: 450px; height: 320px; }
</style>
<div id="frame"><div id="box" tabindex="0" aria-label="Scrolling example">
  <div id="wide">Top of the box</div><p id="end">End of the box</p>
</div></div>
<script>
  const box = document.querySelector('#box');
  console.log(box.clientHeight);
</script>
```

**Expected output** — The console shows a number in CSS pixels. For size properties, compare before and after changing padding or content.

### offsetWidth

```javascript
element.offsetWidth
```

Integer layout width including padding, borders, and scrollbar space where present, excluding margins. Read the property and log its pixel value.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  #frame { position: relative; }
  #box { width: 200px; height: 90px; padding: 10px; border: 3px solid; margin-left: 12px; overflow: auto; }
  #wide { width: 450px; height: 320px; }
</style>
<div id="frame"><div id="box" tabindex="0" aria-label="Scrolling example">
  <div id="wide">Top of the box</div><p id="end">End of the box</p>
</div></div>
<script>
  const box = document.querySelector('#box');
  console.log(box.offsetWidth);
</script>
```

**Expected output** — The console shows a number in CSS pixels. For size properties, compare before and after changing padding or content.

### offsetHeight

```javascript
element.offsetHeight
```

Integer layout height including padding, borders, and scrollbar space where present, excluding margins. Read the property and log its pixel value.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  #frame { position: relative; }
  #box { width: 200px; height: 90px; padding: 10px; border: 3px solid; margin-left: 12px; overflow: auto; }
  #wide { width: 450px; height: 320px; }
</style>
<div id="frame"><div id="box" tabindex="0" aria-label="Scrolling example">
  <div id="wide">Top of the box</div><p id="end">End of the box</p>
</div></div>
<script>
  const box = document.querySelector('#box');
  console.log(box.offsetHeight);
</script>
```

**Expected output** — The console shows a number in CSS pixels. For size properties, compare before and after changing padding or content.

### scrollWidth

```javascript
element.scrollWidth
```

Width required for the content and padding, including content beyond the visible area. Read the property and log its pixel value.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  #frame { position: relative; }
  #box { width: 200px; height: 90px; padding: 10px; border: 3px solid; margin-left: 12px; overflow: auto; }
  #wide { width: 450px; height: 320px; }
</style>
<div id="frame"><div id="box" tabindex="0" aria-label="Scrolling example">
  <div id="wide">Top of the box</div><p id="end">End of the box</p>
</div></div>
<script>
  const box = document.querySelector('#box');
  console.log(box.scrollWidth);
</script>
```

**Expected output** — The console shows a number in CSS pixels. For size properties, compare before and after changing padding or content.

### scrollHeight

```javascript
element.scrollHeight
```

Height required for the content and padding, including content beyond the visible area. Read the property and log its pixel value.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  #frame { position: relative; }
  #box { width: 200px; height: 90px; padding: 10px; border: 3px solid; margin-left: 12px; overflow: auto; }
  #wide { width: 450px; height: 320px; }
</style>
<div id="frame"><div id="box" tabindex="0" aria-label="Scrolling example">
  <div id="wide">Top of the box</div><p id="end">End of the box</p>
</div></div>
<script>
  const box = document.querySelector('#box');
  console.log(box.scrollHeight);
</script>
```

**Expected output** — The console shows a number in CSS pixels. For size properties, compare before and after changing padding or content.

### offsetTop

```javascript
element.offsetTop
```

Vertical layout offset from the top padding edge of the offset parent to the top border edge of the element. Read the property and log its pixel value. [CSSOM View specification](https://drafts.csswg.org/cssom-view/#dom-htmlelement-offsettop)

```html
<!doctype html>
<meta charset="utf-8">
<style>
  #frame { position: relative; }
  #box { width: 200px; height: 90px; padding: 10px; border: 3px solid; margin-left: 12px; overflow: auto; }
  #wide { width: 450px; height: 320px; }
</style>
<div id="frame"><div id="box" tabindex="0" aria-label="Scrolling example">
  <div id="wide">Top of the box</div><p id="end">End of the box</p>
</div></div>
<script>
  const box = document.querySelector('#box');
  console.log(box.offsetTop);
</script>
```

**Expected output** — The console shows a number in CSS pixels. For size properties, compare before and after changing padding or content.

### offsetLeft

```javascript
element.offsetLeft
```

Horizontal layout offset from the left padding edge of the offset parent to the left border edge of the element. Read the property and log its pixel value. [CSSOM View specification](https://drafts.csswg.org/cssom-view/#dom-htmlelement-offsetleft)

```html
<!doctype html>
<meta charset="utf-8">
<style>
  #frame { position: relative; }
  #box { width: 200px; height: 90px; padding: 10px; border: 3px solid; margin-left: 12px; overflow: auto; }
  #wide { width: 450px; height: 320px; }
</style>
<div id="frame"><div id="box" tabindex="0" aria-label="Scrolling example">
  <div id="wide">Top of the box</div><p id="end">End of the box</p>
</div></div>
<script>
  const box = document.querySelector('#box');
  console.log(box.offsetLeft);
</script>
```

**Expected output** — The console shows a number in CSS pixels. For size properties, compare before and after changing padding or content.

### getBoundingClientRect()

```javascript
element.getBoundingClientRect()
```

Returns a `DOMRect` with viewport-relative coordinates and dimensions in CSS pixels. Its position changes when the page scrolls. Add `scrollX` and `scrollY` to left and top for document coordinates.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  #frame { position: relative; }
  #box { width: 200px; height: 90px; padding: 10px; border: 3px solid; margin-left: 12px; overflow: auto; }
  #wide { width: 450px; height: 320px; }
</style>
<div id="frame"><div id="box" tabindex="0" aria-label="Scrolling example">
  <div id="wide">Top of the box</div><p id="end">End of the box</p>
</div></div>
<script>
  const rect = document.querySelector('#box').getBoundingClientRect();
  console.log(rect.left, rect.top, rect.width, rect.height);
</script>
```

**Expected output** — The dimensions are `226` by `116` CSS pixels with the supplied styles.

### scrollTop

```javascript
element.scrollTop = y
```

Read or set the vertical scroll offset in CSS pixels. The browser constrains it to the available scroll range in this example.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  #frame { position: relative; }
  #box { width: 200px; height: 90px; padding: 10px; border: 3px solid; margin-left: 12px; overflow: auto; }
  #wide { width: 450px; height: 320px; }
</style>
<div id="frame"><div id="box" tabindex="0" aria-label="Scrolling example">
  <div id="wide">Top of the box</div><p id="end">End of the box</p>
</div></div>
<script>
  const box = document.querySelector('#box');
  box.scrollTop = 50;
  console.log(box.scrollTop);
</script>
```

**Expected output** — The box scrolls down about 50 pixels.

### scrollLeft

```javascript
element.scrollLeft = x
```

Read or set the horizontal scroll offset. This example uses left-to-right content.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  #frame { position: relative; }
  #box { width: 200px; height: 90px; padding: 10px; border: 3px solid; margin-left: 12px; overflow: auto; }
  #wide { width: 450px; height: 320px; }
</style>
<div id="frame"><div id="box" tabindex="0" aria-label="Scrolling example">
  <div id="wide">Top of the box</div><p id="end">End of the box</p>
</div></div>
<script>
  const box = document.querySelector('#box');
  box.scrollLeft = 45;
  console.log(box.scrollLeft);
</script>
```

**Expected output** — The box scrolls right about 45 pixels.

### scrollTo()

```javascript
element.scrollTo({ top, left, behavior })
```

Scrolls to absolute coordinates in a scroll container. `window.scrollTo()` works on the page. The method returns `undefined`.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  #frame { position: relative; }
  #box { width: 200px; height: 90px; padding: 10px; border: 3px solid; margin-left: 12px; overflow: auto; }
  #wide { width: 450px; height: 320px; }
</style>
<div id="frame"><div id="box" tabindex="0" aria-label="Scrolling example">
  <div id="wide">Top of the box</div><p id="end">End of the box</p>
</div></div>
<script>
  document.querySelector('#box').scrollTo({ top: 100, left: 25 });
</script>
```

**Expected output** — The box scrolls to the specified position.

### scrollBy()

```javascript
element.scrollBy({ top, left, behavior })
```

Adds an offset to the current scroll position. Returns `undefined`.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  #frame { position: relative; }
  #box { width: 200px; height: 90px; padding: 10px; border: 3px solid; margin-left: 12px; overflow: auto; }
  #wide { width: 450px; height: 320px; }
</style>
<div id="frame"><div id="box" tabindex="0" aria-label="Scrolling example">
  <div id="wide">Top of the box</div><p id="end">End of the box</p>
</div></div>
<script>
  const box = document.querySelector('#box');
  box.scrollTop = 20;
  box.scrollBy({ top: 30 });
  console.log(box.scrollTop);
</script>
```

**Expected output** — About `50`.

### scrollIntoView()

```javascript
element.scrollIntoView({ behavior, block })
```

Scrolls ancestor containers as needed to reveal the element. Use `block: 'nearest'` to minimize vertical travel. Check the user's motion preference before smoothing.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  #frame { position: relative; }
  #box { width: 200px; height: 90px; padding: 10px; border: 3px solid; margin-left: 12px; overflow: auto; }
  #wide { width: 450px; height: 320px; }
</style>
<div id="frame"><div id="box" tabindex="0" aria-label="Scrolling example">
  <div id="wide">Top of the box</div><p id="end">End of the box</p>
</div></div>
<script>
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelector('#end').scrollIntoView({ block: 'nearest', behavior: reduced ? 'instant' : 'smooth' });
</script>
```

**Expected output** — The End of the box text becomes visible.

### MutationObserver

```javascript
new MutationObserver(callback)
```

Observe DOM changes. The callback receives mutation records after changes are made. Call `disconnect()` when finished.

```html
<!doctype html>
<meta charset="utf-8">
<ul></ul>
<script>
  const list = document.querySelector('ul');
  const observer = new MutationObserver(records => {
    console.log(records[0].type, records[0].addedNodes.length);
    observer.disconnect();
  });
  observer.observe(list, { childList: true });
  list.append(document.createElement('li'));
</script>
```

**Expected output** — `childList 1`.

### IntersectionObserver

```javascript
new IntersectionObserver(callback, options)
```

Observe whether an element intersects a viewport or supplied scroll root. Read each entry’s `isIntersecting` flag. `threshold` sets the intersection ratio thresholds to track.

```html
<!doctype html>
<meta charset="utf-8">
<div style="height:120vh"></div><p id="badge">Scroll target</p>
<script>
  const badge = document.querySelector('#badge');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
        badge.textContent = 'Reached the lesson';
        observer.unobserve(badge);
      }
    }
  }, { threshold: 0.5 });
  observer.observe(badge);
</script>
```

**Expected output** — Scroll down to update the badge when at least half enters the viewport.

### ResizeObserver

```javascript
new ResizeObserver(callback)
```

Receive element size notifications. Read `contentRect` for the content box in this example. Disconnect when the observed element is retired.

```html
<!doctype html>
<meta charset="utf-8">
<button>Resize</button><p id="box" style="width: 120px; border: 1px solid">Course</p>
<script>
  const box = document.querySelector('#box');
  const observer = new ResizeObserver(([entry]) => console.log(entry.contentRect.width));
  observer.observe(box);
  document.querySelector('button').addEventListener('click', () => box.style.width = '180px');
</script>
```

**Expected output** — The console reports the initial width and then `180` after activation.

### Event constructor

```javascript
new Event(type, { bubbles, cancelable, composed })
```

Create a plain event. The options default to false. Dispatch it on an event target to run its listeners synchronously.

```html
<!doctype html>
<meta charset="utf-8">
<section>Panel</section>
<script>
  const panel = document.querySelector('section');
  panel.addEventListener('ready', () => console.log('Panel ready'));
  panel.dispatchEvent(new Event('ready'));
</script>
```

**Expected output** — `Panel ready`.

### CustomEvent and dispatchEvent()

```javascript
target.dispatchEvent(new CustomEvent(type, { detail, bubbles: true }))
```

Put data in `detail`. `dispatchEvent()` returns false if a cancelable event was canceled, otherwise true.

```html
<!doctype html>
<meta charset="utf-8">
<section>Panel</section>
<script>
  document.body.addEventListener('course:added', event => console.log(event.detail.name));
  const panel = document.querySelector('section');
  panel.dispatchEvent(new CustomEvent('course:added', { detail: { name: 'DOM' }, bubbles: true }));
</script>
```

**Expected output** — `DOM`.

### Shadow DOM and attachShadow()

```javascript
host.attachShadow({ mode: 'open' })
```

Creates and returns a shadow root for a supported host. An open root is available as `host.shadowRoot`. A closed root gives `null` through that property. Code retaining the returned root can still access it.

```html
<!doctype html>
<meta charset="utf-8">
<div id="host"></div><div id="closed"></div><p>Outside</p>
<script>
  const host = document.querySelector('#host');
  const shadow = host.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  style.textContent = 'p { color: teal; font-weight: bold; }';
  const text = document.createElement('p');
  text.textContent = 'Inside the component';
  shadow.append(style, text);
  const closed = document.querySelector('#closed');
  const closedRoot = closed.attachShadow({ mode: 'closed' });
  closedRoot.textContent = 'Closed root';
  console.log(host.shadowRoot === shadow, closed.shadowRoot);
</script>
```

**Expected output** — Only the shadow paragraph gets its root’s paragraph styling. The console shows `true null`.

### Custom elements

```javascript
customElements.define(tagName, classDefinition)
```

Combine a custom element and a shadow root for a reusable Web Component. Custom element names contain a hyphen. The constructor sets up each instance.

```html
<!doctype html>
<meta charset="utf-8">
<course-badge></course-badge>
<script>
  class CourseBadge extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' }).append('DOM course');
    }
  }
  customElements.define('course-badge', CourseBadge);
</script>
```

**Expected output** — The custom element shows its label.

### requestAnimationFrame()

```javascript
requestAnimationFrame(callback)
```

Requests one callback before a future paint. It receives a timestamp and returns an ID for `cancelAnimationFrame()`. Batch related updates and schedule further frames explicitly when animating.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  #frame { position: relative; }
  #box { width: 200px; height: 90px; padding: 10px; border: 3px solid; margin-left: 12px; overflow: auto; }
  #wide { width: 450px; height: 320px; }
</style>
<div id="frame"><div id="box" tabindex="0" aria-label="Scrolling example">
  <div id="wide">Top of the box</div><p id="end">End of the box</p>
</div></div>
<script>
  const box = document.querySelector('#box');
  const width = box.offsetWidth;
  requestAnimationFrame(() => {
    box.style.width = (width + 20) + 'px';
    box.style.borderColor = 'teal';
  });
</script>
```

**Expected output** — The box becomes wider and its border turns teal.

### Safe text and focus

```javascript
element.textContent = untrustedText; element.focus();
```

Treat incoming strings as data. Use a native control to trigger the change. A heading with `tabindex="-1"` can receive programmatic focus without entering the normal tab sequence.

```html
<!doctype html>
<meta charset="utf-8">
<label>Title <input value="&lt;Course&gt;"></label><button type="button">Open</button><h2 tabindex="-1">Details</h2>
<script>
  document.querySelector('button').addEventListener('click', () => {
    const heading = document.querySelector('h2');
    heading.textContent = document.querySelector('input').value;
    heading.focus();
  });
</script>
```

**Expected output** — Click Open and focus moves to the updated heading. Angle brackets typed into the field remain visible as text.

### Security when the interface needs rich text

Cross-site scripting (XSS) occurs when untrusted input can run as code in the page’s origin. Use `textContent` for text and create the surrounding structure with DOM methods. If a feature genuinely accepts rich HTML, use a maintained allowlist-based sanitization approach that accounts for elements, attributes, and URL schemes. A regular expression that strips a single tag cannot cover HTML parsing rules. Validate URLs by parsing them and checking the protocols your feature permits.

### Accessibility during dynamic updates

Use a native `dialog` for modal interactions and return focus to the trigger after closing. Use `aria-expanded` to expose a disclosure button’s state. For background updates, announce a short status without moving focus. Provide a keyboard action for each drag-only operation.

## Real-world example

Render course cards from a template into a fragment and append the result once. Add one delegated action handler to the list. Use an intersection observer to defer optional work until a card enters the viewport.

## Step-by-step walkthrough

### Render reusable cards

1. Define the repeated card layout inside an HTML `template`.
2. Deep-clone `template.content` for one record and set the heading with `textContent`.
3. Collect the card clones in a `DocumentFragment` if you need to prepare a full list before inserting it.
4. Append the fragment to the live document, then inspect the rendered articles.

## Common mistakes

Assuming fragments guarantee faster rendering, changing an observed size in a callback without preventing repeat updates, or assuming a closed shadow root protects secrets. CSS inheritance and custom properties can cross the shadow boundary.

## Best practices

Measure only what you need and batch DOM writes. Disconnect observers when they are no longer needed. Use labels, headings, native buttons, a logical tab order, and visible focus. Use ARIA to describe state when native semantics do not express it, and a polite live region for status changes.

## Student practical tasks

Render three cards with a template. Observe one entering view. Dispatch a custom event from a card when selected. Check the resulting interface with Tab, Shift+Tab, and Enter.

---
title: "Event Propagation and Delegation"
description: "Trace event flow and handle actions on elements created later."
sidebar:
  order: 8
---

## Introduction

Trace event flow and handle actions on elements created later.

## Definition

Propagation is an event’s travel through its path. Delegation uses an ancestor listener to handle events from descendants.

## Why is it required?

Delegation is useful for repeated controls, such as delete buttons in a table, because newly added rows share a stable listener.

## How does it work?

A bubbling click travels through ancestors in capture order toward its target, runs listeners at the target, then travels back through ancestors in reverse order. On the target, capture listeners run before non-capture listeners. `event.eventPhase` is 1 for capture, 2 at the target, and 3 for bubbling.

## Visual diagram

```text
window → document → outer section → inner button  capture
                                     inner button  target
window ← document ← outer section ← inner button  bubble
```

## Syntax, parameters, return values, and examples

:::tip
Save each HTML block in a fresh `example.html` file and open it in a browser. Open the developer console for examples that use `console.log()`.
:::

### Capture, target, and bubble

```javascript
target.addEventListener(type, listener, { capture: true })
```

Capture is `false` by default. Register a capture and a bubble listener on the section, plus two target listeners. Click the plain word Press.

```html
<!doctype html>
<meta charset="utf-8">
<section id="outer"><button id="inner" type="button">Press <strong>here</strong></button></section>
<script>
  const outer = document.querySelector('#outer');
  const inner = document.querySelector('#inner');
  outer.addEventListener('click', () => console.log('1 outer capture'), { capture: true });
  inner.addEventListener('click', () => console.log('3 target bubble listener'));
  inner.addEventListener('click', () => console.log('2 target capture listener'), { capture: true });
  outer.addEventListener('click', () => console.log('4 outer bubble'));
</script>
```

**Expected output** — `1 outer capture`, `2 target capture listener`, `3 target bubble listener`, `4 outer bubble`, in that order.

### once

```javascript
target.addEventListener(type, listener, { once: true })
```

The browser removes the listener after its first invocation.

```html
<!doctype html>
<meta charset="utf-8">
<section id="outer"><button id="inner" type="button">Press <strong>here</strong></button></section>
<script>
  document.querySelector('#inner').addEventListener('click', () => console.log('First click'), { once: true });
</script>
```

**Expected output** — Two activations log `First click` once.

### passive

```javascript
target.addEventListener(type, listener, { passive: true })
```

Declare that this listener will not cancel the default action. Useful for wheel or touch listeners that only observe scrolling.

```html
<!doctype html>
<meta charset="utf-8">
<section id="outer"><button id="inner" type="button">Press <strong>here</strong></button></section>
<script>
  window.addEventListener('wheel', event => console.log(event.deltaY), { passive: true });
  document.body.style.minHeight = '180vh';
</script>
```

**Expected output** — Scrolling with a wheel logs the delta and the page still scrolls.

### stopPropagation()

```javascript
event.stopPropagation()
```

Stops travel to further nodes while allowing other listeners on this target to run.

```html
<!doctype html>
<meta charset="utf-8">
<section id="outer"><button id="inner" type="button">Press <strong>here</strong></button></section>
<script>
  const inner = document.querySelector('#inner');
  inner.addEventListener('click', event => { console.log('first'); event.stopPropagation(); });
  inner.addEventListener('click', () => console.log('second'));
  document.querySelector('#outer').addEventListener('click', () => console.log('outer'));
</script>
```

**Expected output** — `first`, then `second`.

### stopImmediatePropagation()

```javascript
event.stopImmediatePropagation()
```

Stops both travel and remaining listeners for this event on the current target.

```html
<!doctype html>
<meta charset="utf-8">
<section id="outer"><button id="inner" type="button">Press <strong>here</strong></button></section>
<script>
  const inner = document.querySelector('#inner');
  inner.addEventListener('click', event => { console.log('first'); event.stopImmediatePropagation(); });
  inner.addEventListener('click', () => console.log('second'));
  document.querySelector('#outer').addEventListener('click', () => console.log('outer'));
</script>
```

**Expected output** — `first` only.

### preventDefault()

```javascript
event.preventDefault()
```

Cancels the browser default for a cancelable event. Propagation still occurs.

```html
<!doctype html>
<meta charset="utf-8">
<a href="#end">Jump</a><p id="end">Destination</p>
<script>
  document.querySelector('a').addEventListener('click', event => event.preventDefault());
  document.body.addEventListener('click', event => console.log(event.defaultPrevented));
</script>
```

**Expected output** — Click Jump. The hash stays the same and the log shows `true`.

### Delegate with closest()

```javascript
event.target.closest(selector)
```

Find the nearest matching button even when its child was clicked. Guard the target type and container membership before removing a row.

```html
<!doctype html>
<meta charset="utf-8">
<button id="add" type="button">Add course</button><ul id="list"></ul>
<script>
  const list = document.querySelector('#list');
  const add = document.querySelector('#add');
  add.addEventListener('click', () => {
    const row = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.action = 'delete';
    const label = document.createElement('strong');
    label.textContent = 'Delete';
    button.append(label);
    row.append('New course ', button);
    list.append(row);
  });
  list.addEventListener('click', event => {
    const button = event.target instanceof Element && event.target.closest('button[data-action="delete"]');
    if (!button || !list.contains(button)) return;
    button.closest('li').remove();
  });
</script>
```

**Expected output** — Add creates a new course. Click its bold Delete label to remove it.

### Delegate with matches()

```javascript
event.target.matches(selector)
```

Use `matches` if only the actual event target should trigger the action. Here the button contains plain text.

```html
<!doctype html>
<meta charset="utf-8">
<table><thead><tr><th>Student</th><th>Action</th></tr></thead><tbody><tr><td>Mira</td><td><button data-remove type="button">Remove</button></td></tr></tbody></table>
<script>
  const body = document.querySelector('tbody');
  body.addEventListener('click', event => {
    if (event.target instanceof Element && event.target.matches('button[data-remove]')) {
      event.target.closest('tr').remove();
    }
  });
</script>
```

**Expected output** — Remove deletes the only table row.



## Real-world example

Place one click listener on a product grid. Find `event.target.closest('button[data-action]')`, verify the grid contains it, then read `button.closest('article').dataset.productId` to identify the product.

### Delegate product card actions

One grid listener handles both actions. `closest()` finds the action even if the user clicks inside the button. Read the article ID to identify the affected product.

```html
<!doctype html>
<meta charset="utf-8">
<section id="products" aria-label="Products">
  <article data-product-id="P1"><h2>Pen</h2><button data-action="Add"><strong>Add</strong></button></article>
  <article data-product-id="P2"><h2>Notebook</h2><button data-action="Compare">Compare</button></article>
</section>
<p id="result" role="status"></p>
<script>
  const products = document.querySelector('#products');
  const result = document.querySelector('#result');
  products.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    const action = event.target.closest('button[data-action]');
    if (!action || !products.contains(action)) return;
    const card = action.closest('article');
    result.textContent = action.dataset.action + ': ' + card.dataset.productId;
  });
</script>
```

**Expected output** — Click the bold Add label to display `Add: P1`. Compare displays `Compare: P2`.

## Step-by-step walkthrough

### Trace a delegated click

1. Click the bold Delete text inside a dynamically added list row.
2. The list listener receives the click as it bubbles. Its `currentTarget` is the list, while `target` is the bold element.
3. Use `closest()` to find the surrounding Delete button and verify that it belongs to the list.
4. From the button, find and remove the `li`.

## Common mistakes

Using delegation for a non-bubbling event without enabling capture or choosing a bubbling equivalent. Assuming `event.target` and `event.currentTarget` are identical.

## Best practices

Keep delegated listeners near the controls they handle. Check for the relevant selector and avoid stopping propagation unless a specific interaction requires it.

## Student practical tasks

Delegate row deletion in a dynamic table. Add two action types to a product grid and verify that clicks on labels inside buttons work.

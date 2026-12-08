---
title: "DOM Events"
description: "Respond to button clicks, typing, form actions, gestures, and document changes."
sidebar:
  order: 7
---

## Introduction

Respond to button clicks, typing, form actions, gestures, and document changes.

## Definition

An event is a browser notification that an action or state change occurred. An event handler is a function that can respond to it.

## Why is it required?

Event-driven programming lets the page wait for user actions or browser updates.

## How does it work?

An event target dispatches an event. A registered listener receives an event object. A DOM handler property such as `onclick` holds one callback. `addEventListener()` can register multiple distinct callbacks, including named functions, anonymous functions, and arrow functions.

## Syntax, parameters, return values, and examples

:::tip
Save each HTML block in a fresh `example.html` file and open it in a browser. Open the developer console for examples that use `console.log()`.
:::

### Inline handler

```javascript
<button onclick="...">
```

The browser evaluates the inline handler when activated. Keep this form for reading older code.

```html
<!doctype html>
<meta charset="utf-8">
<button onclick="console.log('legacy')">Legacy</button><button id="action" type="button">Add</button>
<label>Practice <input id="field"></label>
<form id="form"><button>Submit</button><button type="reset">Reset</button></form>
<p id="output" aria-live="polite">0</p>
<script>
  const action = document.querySelector('#action');
  const field = document.querySelector('#field');
  const form = document.querySelector('#form');
  const output = document.querySelector('#output');
  console.log('Activate the Legacy button.');
</script>
```

**Expected output** — The Legacy button logs `legacy` when activated.

### Handler property

```javascript
element.onclick = callback
```

Assigns one handler. A later assignment replaces it. Assign `null` to clear it.

```html
<!doctype html>
<meta charset="utf-8">
<button id="action" type="button">Add</button>
<label>Practice <input id="field"></label>
<form id="form"><button>Submit</button><button type="reset">Reset</button></form>
<p id="output" aria-live="polite">0</p>
<script>
  const action = document.querySelector('#action');
  const field = document.querySelector('#field');
  const form = document.querySelector('#form');
  const output = document.querySelector('#output');
  action.onclick = function () { console.log('clicked'); };
</script>
```

**Expected output** — Click Add to log `clicked`.

### addEventListener()

```javascript
target.addEventListener(type, callback, options)
```

Pass the event type without `on`, a listener, and optional listener settings. It returns `undefined`. A second distinct callback can listen to the same event.

```html
<!doctype html>
<meta charset="utf-8">
<button id="action" type="button">Add</button>
<label>Practice <input id="field"></label>
<form id="form"><button>Submit</button><button type="reset">Reset</button></form>
<p id="output" aria-live="polite">0</p>
<script>
  const action = document.querySelector('#action');
  const field = document.querySelector('#field');
  const form = document.querySelector('#form');
  const output = document.querySelector('#output');
  function countClick() { output.textContent = Number(output.textContent) + 1; }
  action.addEventListener('click', countClick);
  action.addEventListener('click', () => console.log('logged'));
</script>
```

**Expected output** — Add increments the counter and logs `logged`.

### removeEventListener()

```javascript
target.removeEventListener(type, callback, options)
```

Use the same listener reference and capture setting. An anonymous function recreated later is a different object. Returns `undefined`.

```html
<!doctype html>
<meta charset="utf-8">
<button id="action" type="button">Add</button>
<label>Practice <input id="field"></label>
<form id="form"><button>Submit</button><button type="reset">Reset</button></form>
<p id="output" aria-live="polite">0</p>
<script>
  const action = document.querySelector('#action');
  const field = document.querySelector('#field');
  const form = document.querySelector('#form');
  const output = document.querySelector('#output');
  const listener = () => console.log('active');
  action.addEventListener('click', listener);
  action.removeEventListener('click', listener);
</script>
```

**Expected output** — Activating Add produces no console message.

### Keyboard key detector

```javascript
event.key; event.code;
```

`key` describes the interpreted key, while `code` describes its physical position. `keydown` can repeat while held. `keyup` fires on release.

```html
<!doctype html>
<meta charset="utf-8">
<button id="action" type="button">Add</button>
<label>Practice <input id="field"></label>
<form id="form"><button>Submit</button><button type="reset">Reset</button></form>
<p id="output" aria-live="polite">0</p>
<script>
  const action = document.querySelector('#action');
  const field = document.querySelector('#field');
  const form = document.querySelector('#form');
  const output = document.querySelector('#output');
  field.addEventListener('keydown', event => {
    output.textContent = event.key + ' / ' + event.code;
  });
  field.addEventListener('keyup', event => console.log(event.type));
</script>
```

**Expected output** — On a typical US layout, Shift+A shows `A / KeyA` and release logs `keyup`.

### Form events

```javascript
form.addEventListener('submit', callback)
```

`input` fires while editing. `change` fires when a change is committed. `submit` targets the form during a submission attempt that passes native checks. `reset` fires before default reset values are restored.

```html
<!doctype html>
<meta charset="utf-8">
<button id="action" type="button">Add</button>
<label>Practice <input id="field"></label>
<form id="form"><button>Submit</button><button type="reset">Reset</button></form>
<p id="output" aria-live="polite">0</p>
<script>
  const action = document.querySelector('#action');
  const field = document.querySelector('#field');
  const form = document.querySelector('#form');
  const output = document.querySelector('#output');
  field.addEventListener('input', () => output.textContent = field.value.length);
  field.addEventListener('change', () => console.log('committed'));
  form.addEventListener('submit', event => { event.preventDefault(); console.log('submitted'); });
  form.addEventListener('reset', () => console.log('reset'));
</script>
```

**Expected output** — Typing updates the count. Commit, Submit, and Reset produce separate messages.

### Focus events

```javascript
element.addEventListener('focus', callback)
```

`focus` and `blur` do not bubble. `focusin` and `focusout` bubble and can be observed on a container.

```html
<!doctype html>
<meta charset="utf-8">
<button id="action" type="button">Add</button>
<label>Practice <input id="field"></label>
<form id="form"><button>Submit</button><button type="reset">Reset</button></form>
<p id="output" aria-live="polite">0</p>
<script>
  const action = document.querySelector('#action');
  const field = document.querySelector('#field');
  const form = document.querySelector('#form');
  const output = document.querySelector('#output');
  field.addEventListener('focus', () => console.log('focus'));
  field.addEventListener('blur', () => console.log('blur'));
  document.body.addEventListener('focusin', event => console.log(event.type));
  document.body.addEventListener('focusout', event => console.log(event.type));
</script>
```

**Expected output** — Tab into and out of Practice to see focus transitions.

### Document and window events

```javascript
window.addEventListener('load', listener)
```

`DOMContentLoaded` follows HTML parsing and deferred script execution. Window `load` waits for dependent resources such as ordinary images. `resize` fires when the viewport changes. `scroll` fires on the object being scrolled.

```html
<!doctype html>
<meta charset="utf-8">
<button id="action" type="button">Add</button>
<label>Practice <input id="field"></label>
<form id="form"><button>Submit</button><button type="reset">Reset</button></form>
<p id="output" aria-live="polite">0</p>
<script>
  const action = document.querySelector('#action');
  const field = document.querySelector('#field');
  const form = document.querySelector('#form');
  const output = document.querySelector('#output');
  document.addEventListener('DOMContentLoaded', () => console.log('DOM ready'));
  window.addEventListener('load', () => console.log('load'));
  window.addEventListener('resize', () => console.log(innerWidth));
  window.addEventListener('scroll', () => { output.textContent = Math.round(scrollY); });
  document.body.style.minHeight = '200vh';
</script>
```

**Expected output** — On reload, DOM ready appears before load. Resize logs the width. Scroll shows the distance.

### Clipboard events

```javascript
input.addEventListener('paste', listener)
```

`copy`, `cut`, and `paste` correspond to native clipboard actions. Clipboard event data is available during the event.

```html
<!doctype html>
<meta charset="utf-8">
<button id="action" type="button">Add</button>
<label>Practice <input id="field"></label>
<form id="form"><button>Submit</button><button type="reset">Reset</button></form>
<p id="output" aria-live="polite">0</p>
<script>
  const action = document.querySelector('#action');
  const field = document.querySelector('#field');
  const form = document.querySelector('#form');
  const output = document.querySelector('#output');
  for (const type of ['copy', 'cut', 'paste']) {
    field.addEventListener(type, event => { output.textContent = event.type; });
  }
</script>
```

**Expected output** — Select text in Practice, then copy, cut, or paste. The page displays the action.

### Drag and drop events

```javascript
event.dataTransfer.setData(type, value)
```

Start on a draggable element. `drag` repeats during movement. `dragenter` and `dragleave` report target transitions. Cancel `dragover` to allow a drop. `drop` reads the drag data and `dragend` finishes the operation.

```html
<!doctype html>
<meta charset="utf-8">
<p id="source" draggable="true">Course</p><p id="zone" style="padding: 25px; border: 1px solid">Drop here</p><button id="action" type="button">Add</button>
<label>Practice <input id="field"></label>
<form id="form"><button>Submit</button><button type="reset">Reset</button></form>
<p id="output" aria-live="polite">0</p>
<script>
  const action = document.querySelector('#action');
  const field = document.querySelector('#field');
  const form = document.querySelector('#form');
  const output = document.querySelector('#output');
  const source = document.querySelector('#source');
  const zone = document.querySelector('#zone');
  source.addEventListener('dragstart', event => event.dataTransfer.setData('text/plain', source.textContent));
  source.addEventListener('drag', () => console.log('drag'));
  source.addEventListener('dragend', () => console.log('finished'));
  zone.addEventListener('dragenter', () => console.log('entered'));
  zone.addEventListener('dragover', event => event.preventDefault());
  zone.addEventListener('dragleave', () => console.log('left'));
  zone.addEventListener('drop', event => {
    event.preventDefault();
    output.textContent = event.dataTransfer.getData('text/plain');
  });
</script>
```

**Expected output** — Drag Course onto the outlined target. The output reads Course.

### Pointer and touch events

```javascript
event.pointerType
```

Pointer events cover mouse, touch, and pen. `pointerdown`, `pointermove`, and `pointerup` track one pointer interaction. Touch events expose touch lists and fire only with supported touch input.

```html
<!doctype html>
<meta charset="utf-8">
<button id="action" type="button">Add</button>
<label>Practice <input id="field"></label>
<form id="form"><button>Submit</button><button type="reset">Reset</button></form>
<p id="output" aria-live="polite">0</p>
<script>
  const action = document.querySelector('#action');
  const field = document.querySelector('#field');
  const form = document.querySelector('#form');
  const output = document.querySelector('#output');
  for (const type of ['pointerdown', 'pointermove', 'pointerup']) {
    action.addEventListener(type, event => { output.textContent = event.type + ' ' + event.pointerType; });
  }
  for (const type of ['touchstart', 'touchmove', 'touchend']) {
    action.addEventListener(type, event => console.log(event.type, event.changedTouches.length));
  }
</script>
```

**Expected output** — Point at or press Add. A mouse reports `mouse`, and touch input produces touch logs where supported.

### Event object

```javascript
event.type; event.target; event.currentTarget;
```

`target` is the exposed event origin. `currentTarget` is the element whose listener is running. `clientX` and `clientY` use viewport coordinates in pixels.

```html
<!doctype html>
<meta charset="utf-8">
<button id="action" type="button">Add</button>
<label>Practice <input id="field"></label>
<form id="form"><button>Submit</button><button type="reset">Reset</button></form>
<p id="output" aria-live="polite">0</p>
<script>
  const action = document.querySelector('#action');
  const field = document.querySelector('#field');
  const form = document.querySelector('#form');
  const output = document.querySelector('#output');
  action.append(document.createElement('strong'));
  action.lastElementChild.textContent = ' one';
  action.addEventListener('click', event => {
    console.log(event.type, event.target.tagName, event.currentTarget.tagName, event.clientX, event.clientY);
  });
</script>
```

**Expected output** — Click `one` to log `click STRONG BUTTON` and the click coordinates.

### Event controls

```javascript
event.preventDefault(); event.stopPropagation(); event.stopImmediatePropagation();
```

Cancel a cancelable default with `preventDefault()`. Stop travel to other nodes with `stopPropagation()`. Use `stopImmediatePropagation()` to also stop later handlers for the same event on the current target.

```html
<!doctype html>
<meta charset="utf-8">
<button id="action" type="button">Add</button>
<label>Practice <input id="field"></label>
<form id="form"><button>Submit</button><button type="reset">Reset</button></form>
<p id="output" aria-live="polite">0</p>
<script>
  const action = document.querySelector('#action');
  const field = document.querySelector('#field');
  const form = document.querySelector('#form');
  const output = document.querySelector('#output');
  form.addEventListener('submit', event => {
    event.preventDefault();
    event.stopPropagation();
    console.log('handled locally');
  });
  document.body.addEventListener('submit', () => console.log('body'));
  action.addEventListener('click', event => event.stopImmediatePropagation());
  action.addEventListener('click', () => console.log('second'));
</script>
```

**Expected output** — Submit logs `handled locally` without navigation. Add produces no log.

### Mouse position tracker

```javascript
event.clientX; event.clientY;
```

Listen for movement in a region, then format its viewport coordinates for the reader.

```html
<!doctype html>
<meta charset="utf-8">
<p id="tracker" style="padding: 2rem; border: 1px solid">Move here</p>
<script>
  const tracker = document.querySelector('#tracker');
  tracker.addEventListener('mousemove', event => {
    tracker.textContent = 'X ' + event.clientX + ', Y ' + event.clientY;
  });
</script>
```

**Expected output** — Moving over the box updates the coordinates.

### Password Show/Hide

```javascript
input.type = 'text'
```

Read the current input type, set the new type, and update the button label.

```html
<!doctype html>
<meta charset="utf-8">
<label>Password <input id="password" type="password"></label><button id="show" type="button">Show password</button>
<script>
  const password = document.querySelector('#password');
  const show = document.querySelector('#show');
  show.addEventListener('click', () => {
    const reveal = password.type === 'password';
    password.type = reveal ? 'text' : 'password';
    show.textContent = reveal ? 'Hide password' : 'Show password';
  });
</script>
```

**Expected output** — The same password is displayed or masked on each press.

| Mouse event | When it fires |
| --- | --- |
| click | Activation, including keyboard activation on native buttons |
| dblclick | Two clicks recognized as a double click |
| mousedown | Mouse button pressed |
| mouseup | Mouse button released |
| mousemove | Mouse moved |
| mouseover | Pointer enters target or a descendant, bubbles |
| mouseout | Pointer leaves target or moves into a descendant, bubbles |
| mouseenter | Pointer enters the element boundary, does not bubble |
| mouseleave | Pointer leaves the element boundary, does not bubble |
| contextmenu | Context menu requested, often by right click |

### Try each mouse event

Copy this example and change the `type` string to one event from the table at a time. Move between the box and its bold child to compare the boundary events. Right-click for `contextmenu`.

```html
<!doctype html>
<meta charset="utf-8">
<div id="box" style="padding: 2rem; border: 1px solid">
  Try a mouse action <strong>on this child too</strong>
</div>
<output id="result"></output>
<script>
  const type = 'mouseover';
  const box = document.querySelector('#box');
  const result = document.querySelector('#result');
  box.addEventListener(type, event => {
    result.textContent = event.type + ' on ' + event.target.tagName;
  });
</script>
```

**Expected output** — The output reports the configured type and the affected tag.

### click

Click or activate the native button with Enter.

```html
<!doctype html>
<meta charset="utf-8">
<button type="button" style="padding: 1rem">Try <strong>the event</strong></button>
<p role="status">Waiting</p>
<script>
  const button = document.querySelector('button');
  const status = document.querySelector('[role="status"]');
  button.addEventListener('click', event => {
    status.textContent = event.type;
  });
</script>
```

**Expected output** — Use the button once to display `click`.

### dblclick

Use two rapid mouse clicks to trigger the double click event.

```html
<!doctype html>
<meta charset="utf-8">
<button type="button" style="padding: 1rem">Try <strong>the event</strong></button>
<p role="status">Waiting</p>
<script>
  const button = document.querySelector('button');
  const status = document.querySelector('[role="status"]');
  button.addEventListener('dblclick', event => {
    status.textContent = event.type;
  });
</script>
```

**Expected output** — Double-click to display `dblclick`.

### mousedown

Press a mouse button down over the control.

```html
<!doctype html>
<meta charset="utf-8">
<button type="button" style="padding: 1rem">Try <strong>the event</strong></button>
<p role="status">Waiting</p>
<script>
  const button = document.querySelector('button');
  const status = document.querySelector('[role="status"]');
  button.addEventListener('mousedown', event => {
    status.textContent = event.type;
  });
</script>
```

**Expected output** — Holding the button already displays `mousedown`.

### mouseup

Release a mouse button over the control.

```html
<!doctype html>
<meta charset="utf-8">
<button type="button" style="padding: 1rem">Try <strong>the event</strong></button>
<p role="status">Waiting</p>
<script>
  const button = document.querySelector('button');
  const status = document.querySelector('[role="status"]');
  button.addEventListener('mouseup', event => {
    status.textContent = event.type;
  });
</script>
```

**Expected output** — Release to display `mouseup`.

### mousemove

Move the mouse inside the control.

```html
<!doctype html>
<meta charset="utf-8">
<button type="button" style="padding: 1rem">Try <strong>the event</strong></button>
<p role="status">Waiting</p>
<script>
  const button = document.querySelector('button');
  const status = document.querySelector('[role="status"]');
  button.addEventListener('mousemove', event => {
    status.textContent = event.type;
  });
</script>
```

**Expected output** — The status displays `mousemove` as the cursor moves.

### mouseover

Move from outside onto the control or onto its child.

```html
<!doctype html>
<meta charset="utf-8">
<button type="button" style="padding: 1rem">Try <strong>the event</strong></button>
<p role="status">Waiting</p>
<script>
  const button = document.querySelector('button');
  const status = document.querySelector('[role="status"]');
  button.addEventListener('mouseover', event => {
    status.textContent = event.type;
  });
</script>
```

**Expected output** — Entering the button or its inner label displays `mouseover`.

### mouseout

Move from the control into a child or outside it.

```html
<!doctype html>
<meta charset="utf-8">
<button type="button" style="padding: 1rem">Try <strong>the event</strong></button>
<p role="status">Waiting</p>
<script>
  const button = document.querySelector('button');
  const status = document.querySelector('[role="status"]');
  button.addEventListener('mouseout', event => {
    status.textContent = event.type;
  });
</script>
```

**Expected output** — The status displays `mouseout` on that transition.

### mouseenter

Move from outside into the control’s boundary.

```html
<!doctype html>
<meta charset="utf-8">
<button type="button" style="padding: 1rem">Try <strong>the event</strong></button>
<p role="status">Waiting</p>
<script>
  const button = document.querySelector('button');
  const status = document.querySelector('[role="status"]');
  button.addEventListener('mouseenter', event => {
    status.textContent = event.type;
  });
</script>
```

**Expected output** — The status displays `mouseenter` on entry. Moving to the inner label does not cause a second event on the button.

### mouseleave

Move from inside the control beyond its boundary.

```html
<!doctype html>
<meta charset="utf-8">
<button type="button" style="padding: 1rem">Try <strong>the event</strong></button>
<p role="status">Waiting</p>
<script>
  const button = document.querySelector('button');
  const status = document.querySelector('[role="status"]');
  button.addEventListener('mouseleave', event => {
    status.textContent = event.type;
  });
</script>
```

**Expected output** — The status displays `mouseleave` when exiting the button.

### contextmenu

Request the browser’s context menu, typically with a right click.

```html
<!doctype html>
<meta charset="utf-8">
<button type="button" style="padding: 1rem">Try <strong>the event</strong></button>
<p role="status">Waiting</p>
<script>
  const button = document.querySelector('button');
  const status = document.querySelector('[role="status"]');
  button.addEventListener('contextmenu', event => {
    status.textContent = event.type;
  });
</script>
```

**Expected output** — The status displays `contextmenu` and the browser menu can still open.

## Real-world example

Use `input` to keep a character counter in sync with what the student types or pastes. Use a real button with a `click` listener so mouse, touch, and keyboard activation all work.

## Step-by-step walkthrough

### Trace the counter from click to output

1. Select the button and output before registering listeners.
2. Pass the function reference `countClick` to `addEventListener()`.
3. Activate Add and convert the displayed string to a number before adding one.
4. Check that the output changes and the second listener logs independently.

## Common mistakes

Calling a listener during registration, using an `on` prefix with `addEventListener()`, or assigning a second `onclick` handler and losing the first.

## Best practices

Choose native controls and small named handlers. Avoid constant console logging for high-frequency events in production. Provide keyboard alternatives for drag interactions.

## Student practical tasks

Extend the counter with Subtract and Reset. Add a maximum to the character counter and show remaining characters. Test the key detector with Shift and with arrow keys.

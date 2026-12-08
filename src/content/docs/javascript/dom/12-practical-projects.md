---
title: DOM Practical Projects
description: Build 30 complete vanilla JavaScript applications from counters to management systems.
sidebar:
  order: 12
---

## Introduction

Build these projects in order. Each project has its own HTML structure, CSS, and JavaScript in one copyable file. Try the expected output before attempting the extension task.

## Definition

A DOM application reads page elements and events and updates the page to reflect its current state. That state can be one number, a form selection, or a collection of records.

## Why is it required?

Projects combine the methods from the first eleven chapters into complete interactions. They also give you a chance to test empty input, keyboard operation, and repeated actions.

## How does it work?

HTML provides controls and output areas. CSS styles the page. JavaScript receives events and updates data, then renders the current state through DOM methods.

```text
User action → event listener → state change → DOM update → visible result
```

## Syntax, parameters, and return values

The first project uses `button.addEventListener('click', handler)`. Pass the event type and a function. The browser passes the event object to that function when it runs. Registration returns `undefined`. Assigning `output.textContent = value` then updates the visible label.

## Run each example

Save one complete block as an HTML file and open it. For stable storage behavior, serve your project directory locally. If you have Python, run `python -m http.server 8000` in that directory and browse to the file from `http://localhost:8000/`.

Local Storage is a browser API that stores strings by origin. Use JSON to store classroom records and keep sensitive data out of browser storage. Timers such as `setInterval()` schedule tasks. `Date`, `Map`, `Set`, and `Intl` are JavaScript features. The DOM APIs connect this supporting code to the page.

## Level 1 — Beginner

### 1. Counter Application

- **Objective** — Track a number with three buttons.
- **DOM concepts** — querySelector, click, textContent.
- **Functional requirements** — Add, subtract, and reset a count.

#### Expected user interface

Buttons labeled `Subtract`, `Add`, `Reset`. The count starts at zero.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Counter Application</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
  </style>
</head>
<body>
  <main>
    <h1>Counter Application</h1>
    <output id="count" aria-live="polite">0</output>
    <div><button data-step="-1">Subtract</button><button data-step="1">Add</button><button id="reset">Reset</button>
    </div>
  </main>
  <script>
    let count = 0;
    const display = document.querySelector('#count');
    function render() {
      display.textContent = count;
    }
    for (const button of document.querySelectorAll('[data-step]')) {
      button.addEventListener('click', () => {
        count += Number(button.dataset.step);
        render();
      });
    }
    document.querySelector('#reset').addEventListener('click', () => {
      count = 0;
      render();
    });
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Keep the number in a variable.
2. Convert the button?s data attribute from text to a number.
3. Update the display after each operation.

#### Expected output

Add twice and Subtract once to display 1. Reset displays 0.

#### Additional task for students

Add a minimum of zero.

### 2. Background Color Changer

- **Objective** — Apply a selected background color.
- **DOM concepts** — value, change, style.
- **Functional requirements** — Choose from readable background colors and restore the original color.

#### Expected user interface

Fields or indicators labeled `Background`. The label and dropdown appear inside the color panel.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Background Color Changer</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
  </style>
</head>
<body>
  <main>
    <h1>Background Color Changer</h1>
    <label>Background <select id="color"><option value="">Default</option><option value="#e0f2fe">Blue</option><option value="#fef3c7">Amber</option></select>
    </label>
  </main>
  <script>
    const select = document.querySelector('#color');
    select.addEventListener('change', () => {
      const surface = document.querySelector('main');
      surface.style.backgroundColor = select.value;
    });
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Store each color in an option value.
2. Read the selected value on change.
3. Assign it as an inline style.
4. An empty value clears the inline declaration.

#### Expected output

Select Amber to change the panel. Select Default to restore it.

#### Additional task for students

Display the selected color name in an output.

### 3. Random Color Generator

- **Objective** — Generate a random hex color and display its code.
- **DOM concepts** — click, style, textContent.
- **Functional requirements** — Show a new color swatch and a six-digit code.

#### Expected user interface

Buttons labeled `Generate color`. The hexadecimal code sits above a bordered swatch.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Random Color Generator</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
    #swatch { min-height: 4rem; border: 1px solid; background: #fff; }
  </style>
</head>
<body>
  <main>
    <h1>Random Color Generator</h1>
    <button id="generate">Generate color</button>
    <p><output id="hex">#ffffff</output>
    </p>
    <div id="swatch" aria-hidden="true">
    </div>
  </main>
  <script>
    const swatch = document.querySelector('#swatch');
    document.querySelector('#generate').addEventListener('click', () => {
      const number = Math.floor(Math.random() * 0x1000000);
      const color = '#' + number.toString(16).padStart(6, '0');
      document.querySelector('#hex').textContent = color;
      swatch.style.backgroundColor = color;
    });
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Draw an integer from the 24-bit color range.
2. Convert it to hexadecimal and pad leading zeros.
3. Update the text and swatch together.

#### Expected output

The swatch may become teal and the output may read #14b8a6. A repeated color is possible.

#### Additional task for students

Keep a text history of the five most recent colors.

### 4. Password Show/Hide

- **Objective** — Let the user check what they entered.
- **DOM concepts** — input.type, click, textContent.
- **Functional requirements** — Keep the value while changing its visibility and action label.

#### Expected user interface

Fields or indicators labeled `Password`. Buttons labeled `Show password`. A masked password field sits next to its visibility control.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Password Show/Hide</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
  </style>
</head>
<body>
  <main>
    <h1>Password Show/Hide</h1>
    <label>Password <input id="password" type="password" autocomplete="current-password">
    </label><button id="toggle" type="button">Show password</button>
  </main>
  <script>
    const input = document.querySelector('#password');
    const toggle = document.querySelector('#toggle');
    toggle.addEventListener('click', () => {
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      toggle.textContent = show ? 'Hide password' : 'Show password';
    });
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Detect whether the input is currently masked.
2. Switch its type.
3. Label the button with the next available action.

#### Expected output

Type a sample password. The first press reveals it and the second masks it.

#### Additional task for students

Mask the password again when the document becomes hidden.

### 5. Character Counter

- **Objective** — Display a live count for a short description.
- **DOM concepts** — input, textarea.value, output.
- **Functional requirements** — Count while typing or pasting, show the limit, and update after deleting text.

#### Expected user interface

Fields or indicators labeled `Description (up to 120 characters)`. The live count appears beneath the description.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Character Counter</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
  </style>
</head>
<body>
  <main>
    <h1>Character Counter</h1>
    <label for="description">Description (up to 120 characters)</label><textarea id="description" maxlength="120" rows="4"></textarea>
    <p><output id="count" for="description">0 / 120</output>
    </p>
  </main>
  <script>
    const description = document.querySelector('#description');
    const count = document.querySelector('#count');
    function renderCount() {
      count.textContent = description.value.length + ' / ' + description.maxLength;
    }
    description.addEventListener('input', renderCount);
    renderCount();
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Listen to input events so pasted text also counts.
2. Read the current length and maxlength.
3. JavaScript length and HTML maxlength use UTF-16 code units, so some displayed symbols count as more than one.

#### Expected output

Type DOM to display 3 / 120. Remove M to display 2 / 120.

#### Additional task for students

Add a visible warning when fewer than ten units remain.

### 6. Digital Clock

- **Objective** — Show the current local time once per second.
- **DOM concepts** — textContent, time.dateTime.
- **Functional requirements** — Show a time immediately and keep it up to date.

#### Expected user interface

The local time appears in large figures.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Digital Clock</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
    #clock { font-size: 2rem; font-variant-numeric: tabular-nums; }
  </style>
</head>
<body>
  <main>
    <h1>Digital Clock</h1>
    <p>Local time <time id="clock"></time>
    </p>
  </main>
  <script>
    const clock = document.querySelector('#clock');
    const timeFormat = new Intl.DateTimeFormat(undefined, { timeStyle: 'medium' });
    function updateTime() {
      const now = new Date();
      clock.dateTime = now.toISOString();
      clock.textContent = timeFormat.format(now);
    }
    updateTime();
    setInterval(updateTime, 1000);
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Read the clock from Date on each tick so delayed ticks do not accumulate drift.
2. Format the time for the learner?s locale and update the time element.
3. setInterval is a browser timer API.

#### Expected output

The clock displays the local time, such as 10:32:05 AM, and updates about once per second.

#### Additional task for students

Add a Pause button that clears the timer and a Resume button that starts it again.

### 7. Image Changer

- **Objective** — Switch between two sample images.
- **DOM concepts** — img.src, img.alt, click.
- **Functional requirements** — Display one illustration and keep its alternative text synchronized.

#### Expected user interface

Buttons labeled `Blue badge`, `Green badge`. The current badge appears above its two choices.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Image Changer</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
  </style>
</head>
<body>
  <main>
    <h1>Image Changer</h1>
    <img id="picture" width="240" height="120" alt="">
    <div><button data-image="0">Blue badge</button><button data-image="1">Green badge</button>
    </div>
  </main>
  <script>
    const picture = document.querySelector('#picture');
    const colors = [
      { fill: '#2563eb', label: 'Blue circle badge' },
      { fill: '#15803d', label: 'Green circle badge' }
    ];
    function showBadge(index) {
      const badge = colors[index];
      const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="120"><circle cx="120" cy="60" r="50" fill="' + badge.fill + '"/></svg>';
      picture.src = 'data:image/svg+xml,' + encodeURIComponent(svg);
      picture.alt = badge.label;
    }
    for (const button of document.querySelectorAll('[data-image]')) {
      button.addEventListener('click', () => showBadge(Number(button.dataset.image)));
    }
    showBadge(0);
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Choose the image record by index.
2. Encode the supplied illustration into a URL so no separate image files are needed.
3. Assign the source and alternative text together.

#### Expected output

Green badge displays a green circle and updates the image’s alternative text.

#### Additional task for students

Add a third choice and identify the currently selected button.

### 8. Show/Hide Content

- **Objective** — Build an accessible disclosure.
- **DOM concepts** — hidden, aria-expanded, click.
- **Functional requirements** — Open and close a panel with a labeled button.

#### Expected user interface

Buttons labeled `Course details`. The schedule paragraph starts hidden.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Show/Hide Content</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
  </style>
</head>
<body>
  <main>
    <h1>Show/Hide Content</h1>
    <button id="toggle" aria-expanded="false" aria-controls="details">Course details</button>
    <p id="details" hidden>Classes begin on Monday.</p>
  </main>
  <script>
    const toggle = document.querySelector('#toggle');
    const details = document.querySelector('#details');
    toggle.addEventListener('click', () => {
      details.hidden = !details.hidden;
      toggle.setAttribute('aria-expanded', String(!details.hidden));
    });
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Connect the control to its panel by ID.
2. Toggle the hidden property.
3. Publish the new open state with aria-expanded.

#### Expected output

The first press displays the schedule. The second hides it.

#### Additional task for students

Put a link in the panel and test the Tab order when hidden.

### 9. Simple Calculator

- **Objective** — Calculate with two numeric inputs.
- **DOM concepts** — submit, valueAsNumber, textContent.
- **Functional requirements** — Add, subtract, multiply, divide, and explain invalid division.

#### Expected user interface

Fields or indicators labeled `First`, `Operation`, `Second`. Buttons labeled `Calculate`. The calculation result appears below the fields.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Simple Calculator</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
  </style>
</head>
<body>
  <main>
    <h1>Simple Calculator</h1>
    <form>
    <label>First <input name="a" type="number" step="any" required>
    </label>
    <label>Operation <select name="operator"><option>+</option><option>−</option><option>×</option><option>÷</option></select>
    </label>
    <label>Second <input name="b" type="number" step="any" required>
    </label><button>Calculate</button>
    </form><output id="result" aria-live="polite"></output>
  </main>
  <script>
    const form = document.querySelector('form');
    const result = document.querySelector('#result');
    const operations = {
      '+': (a, b) => a + b,
      '−': (a, b) => a - b,
      '×': (a, b) => a * b,
      '÷': (a, b) => a / b
    };
    form.addEventListener('submit', event => {
      event.preventDefault();
      const { a, b, operator } = form.elements;
      if (operator.value === '÷' && b.valueAsNumber === 0) {
        result.textContent = 'Cannot divide by zero.';
        return;
      }
      const answer = operations[operator.value](a.valueAsNumber, b.valueAsNumber);
      result.textContent = Number.isFinite(answer) ? String(answer) : 'Result is out of range.';
    });
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Cancel the form?s default navigation.
2. Read numeric operands, handle division by zero, then choose the matching arithmetic function.
3. Write the result as text.

#### Expected output

Enter 8, select ×, and enter 4. Calculate shows 32.

#### Additional task for students

Add a history list for successful calculations.

### 10. Dark and Light Mode

- **Objective** — Switch the panel’s theme and keep the preference.
- **DOM concepts** — classList.toggle, setAttribute, click.
- **Functional requirements** — Toggle the theme, maintain button state, and attempt to restore the choice on reload.

#### Expected user interface

Buttons labeled `Dark theme`. The page panel changes color when Dark theme is pressed.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Dark and Light Mode</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
    main.dark { color-scheme: dark; background: #172033; color: #f8fafc; }
  </style>
</head>
<body>
  <main>
    <h1>Dark and Light Mode</h1>
    <button id="theme" aria-pressed="false">Dark theme</button>
    <p>Your course materials appear here.</p>
    <p id="status" role="status">
    </p>
  </main>
  <script>
    const panel = document.querySelector('main');
    const theme = document.querySelector('#theme');
    const status = document.querySelector('#status');
    const key = 'appxwind-dark-theme';
    function applyTheme(dark) {
      panel.classList.toggle('dark', dark);
      theme.setAttribute('aria-pressed', String(dark));
    }
    try {
      applyTheme(localStorage.getItem(key) === 'true');
    } catch {
      status.textContent = 'Theme storage is unavailable.';
    }
    theme.addEventListener('click', () => {
      const dark = !panel.classList.contains('dark');
      applyTheme(dark);
      try {
        localStorage.setItem(key, String(dark));
      } catch {
        status.textContent = 'Theme changed for this page only.';
      }
    });
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Toggle the CSS class and announce its pressed state.
2. Store the boolean as a string with Local Storage, a browser storage API.
3. Catch storage failures so the button still works.

#### Expected output

The theme changes on press. With storage available, it survives a reload at the same origin.

#### Additional task for students

Use the system’s preferred color scheme when there is no saved choice.

## Level 2 — Intermediate

### 1. To-Do List Application

- **Objective** — Create, complete, and remove tasks.
- **DOM concepts** — submit, createElement, append, remove.
- **Functional requirements** — Add a trimmed task, check it off, and remove it.

#### Expected user interface

Fields or indicators labeled `Task`. Buttons labeled `Add task`. New tasks appear as rows with checkboxes and Remove buttons.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>To-Do List Application</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
    li label:has(:checked) { text-decoration: line-through; }
  </style>
</head>
<body>
  <main>
    <h1>To-Do List Application</h1>
    <form>
    <label>Task <input name="task" required maxlength="100">
    </label><button>Add task</button>
    </form>
    <ul id="tasks">
    </ul>
  </main>
  <script>
    const form = document.querySelector('form');
    const tasks = document.querySelector('#tasks');
    form.addEventListener('submit', event => {
      event.preventDefault();
      const title = form.elements.task.value.trim();
      if (!title) return;
      const row = document.createElement('li');
      const label = document.createElement('label');
      const done = document.createElement('input');
      done.type = 'checkbox';
      label.append(done, ' ' + title);
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label', 'Remove ' + title);
      remove.addEventListener('click', () => {
        row.remove();
        form.elements.task.focus();
      });
      row.append(label, ' ', remove);
      tasks.append(row);
      form.reset();
      form.elements.task.focus();
    });
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Read the task and create a row with a native checkbox and a remove button.
2. Add the row and return focus to the input.
3. CSS styles the checked state.

#### Expected output

Add Study DOM. Its checkbox marks it complete. Remove deletes it.

#### Additional task for students

Add a count of incomplete tasks.

### 2. Student Registration Form

- **Objective** — Capture enrollment data and show a receipt.
- **DOM concepts** — submit, form.elements, FormData, setCustomValidity.
- **Functional requirements** — Validate the name, email, and chosen program. Display the accepted enrollment.

#### Expected user interface

Fields or indicators labeled `Student`, `Email`, `Program`. Buttons labeled `Register`. A confirmation appears beneath the registration form.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Student Registration Form</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
  </style>
</head>
<body>
  <main>
    <h1>Student Registration Form</h1>
    <form>
    <label>Student <input name="student" required>
    </label>
    <label>Email <input name="email" required type="email">
    </label>
    <label>Program <select name="program" required><option value="">Choose a program</option><option>BCA</option><option>BSc IT</option><option>Diploma</option></select>
    </label><button>Register</button>
    </form>
    <p id="receipt" role="status">
    </p>
  </main>
  <script>
    const form = document.querySelector('form');
    const name = form.elements.student;
    const receipt = document.querySelector('#receipt');
    name.addEventListener('input', () => {
      name.setCustomValidity(name.value.trim() ? '' : 'Enter your name.');
    });
    form.addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(form);
      receipt.textContent = data.get('student').trim() + ' registered for ' + data.get('program') + '.';
      form.reset();
    });
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Use native required and email checks.
2. Reject a whitespace-only name when it is edited.
3. Read the accepted values with FormData, then reset the fields.

#### Expected output

Register Mira with a valid email and BCA. The confirmation reads Mira registered for BCA.

#### Additional task for students

Add a schedule radio group and include it in the receipt.

### 3. Dynamic HTML Table

- **Objective** — Render score data and sort it by marks.
- **DOM concepts** — insertRow, insertCell, replaceChildren, click.
- **Functional requirements** — Show each student’s marks and sort rows in descending order.

#### Expected user interface

Buttons labeled `Sort by marks`. A results table shows student names and marks.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Dynamic HTML Table</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
  </style>
</head>
<body>
  <main>
    <h1>Dynamic HTML Table</h1>
    <button id="sort">Sort by marks</button>
    <table><caption>Course results</caption><thead><tr><th scope="col">Student</th><th scope="col">Marks</th></tr></thead><tbody></tbody>
    </table>
  </main>
  <script>
    const students = [
      { name: 'Dev', marks: 70 },
      { name: 'Asha', marks: 92 },
      { name: 'Mira', marks: 85 }
    ];
    const body = document.querySelector('tbody');
    function render(rows) {
      body.replaceChildren();
      for (const student of rows) {
        const row = body.insertRow();
        row.insertCell().textContent = student.name;
        row.insertCell().textContent = student.marks;
      }
    }
    document.querySelector('#sort').addEventListener('click', () => {
      render([...students].sort((a, b) => b.marks - a.marks));
    });
    render(students);
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Keep rows in an array.
2. Render into the table body without replacing the headers.
3. Sort a copy and pass the ordered data to the renderer.

#### Expected output

The original order is Dev, Asha, Mira. Sorting changes it to Asha, Mira, Dev.

#### Additional task for students

Add a minimum-mark filter.

### 4. Image Slider

- **Objective** — Browse a small gallery with wraparound navigation.
- **DOM concepts** — img.src, img.alt, click, textContent.
- **Functional requirements** — Show one image and caption with Previous and Next controls.

#### Expected user interface

Buttons labeled `Previous`, `Next`. The illustration and slide number appear above the navigation buttons.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Image Slider</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
  </style>
</head>
<body>
  <main>
    <h1>Image Slider</h1>
    <figure><img id="slide" width="240" height="120" alt=""><figcaption id="caption" aria-live="polite"></figcaption>
    </figure><button id="previous">Previous</button><button id="next">Next</button>
  </main>
  <script>
    const slides = [
      { name: 'Blue square', color: '#2563eb' },
      { name: 'Green square', color: '#15803d' },
      { name: 'Purple square', color: '#7e22ce' }
    ];
    const image = document.querySelector('#slide');
    const caption = document.querySelector('#caption');
    let index = 0;
    function render() {
      const slide = slides[index];
      const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="120"><rect x="70" y="10" width="100" height="100" fill="' + slide.color + '"/></svg>';
      image.src = 'data:image/svg+xml,' + encodeURIComponent(svg);
      image.alt = slide.name;
      caption.textContent = (index + 1) + ' of ' + slides.length;
    }
    function move(step) {
      index = (index + step + slides.length) % slides.length;
      render();
    }
    document.querySelector('#previous').addEventListener('click', () => move(-1));
    document.querySelector('#next').addEventListener('click', () => move(1));
    render();
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Keep the current slide index.
2. Use remainder arithmetic to wrap after the last slide or before the first.
3. Render the matching image, alt text, and count.

#### Expected output

Previous on slide 1 displays the purple square and 3 of 3.

#### Additional task for students

Add one button per slide with its image name as the accessible label.

### 5. FAQ Accordion

- **Objective** — Show at most one answer at a time.
- **DOM concepts** — details.open, toggle, querySelectorAll.
- **Functional requirements** — Keep the native disclosure behavior and close another answer when a new one opens.

#### Expected user interface

Two questions act as native disclosure controls, and the open answer appears under its question.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>FAQ Accordion</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
    details { border-bottom: 1px solid; padding: .75rem 0; } summary { cursor: pointer; }
  </style>
</head>
<body>
  <main>
    <h1>FAQ Accordion</h1>
    <details><summary>When do classes start?</summary>
    <p>Monday at 9 AM.</p></details><details><summary>Do I need a framework?</summary>
    <p>Basic HTML, CSS, and JavaScript are enough.</p></details>
  </main>
  <script>
    const panels = document.querySelectorAll('details');
    for (const panel of panels) {
      panel.addEventListener('toggle', () => {
        if (!panel.open) return;
        for (const other of panels) {
          if (other !== panel) other.open = false;
        }
      });
    }
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Use summary for keyboard-accessible native toggling.
2. When a panel is open, close its siblings.
3. Ignore notifications from panels that just closed.

#### Expected output

Open the second question. The first answer closes if it was open.

#### Additional task for students

Add a third question and test using only Tab and Enter.

### 6. Tabs Component

- **Objective** — Show one of two panels from a keyboard-operable tab list.
- **DOM concepts** — dataset, focus, hidden, keydown, setAttribute.
- **Functional requirements** — Select a panel by click, Left/Right arrows, Home, or End.

#### Expected user interface

Buttons labeled `Overview`, `Schedule`. A tab strip sits above a single visible content panel.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tabs Component</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
    [aria-selected="true"] { border-bottom: .25rem solid #2563eb; font-weight: bold; } [role="tabpanel"] { padding: 1rem 0; }
  </style>
</head>
<body>
  <main>
    <h1>Tabs Component</h1>
    <div role="tablist" aria-label="Course information"><button id="overview-tab" role="tab" aria-selected="true" aria-controls="overview">Overview</button><button id="schedule-tab" role="tab" aria-selected="false" aria-controls="schedule" tabindex="-1">Schedule</button>
    </div>
    <section id="overview" role="tabpanel" aria-labelledby="overview-tab" tabindex="0">Learn to build interactive pages.</section>
    <section id="schedule" role="tabpanel" aria-labelledby="schedule-tab" tabindex="0" hidden>Classes start Monday.</section>
  </main>
  <script>
    const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
    function activate(index) {
      tabs.forEach((tab, position) => {
        const selected = position === index;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
      });
      tabs[index].focus();
    }
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activate(index));
      tab.addEventListener('keydown', event => {
        const actions = {
          ArrowLeft: (index - 1 + tabs.length) % tabs.length,
          ArrowRight: (index + 1) % tabs.length,
          Home: 0,
          End: tabs.length - 1
        };
        if (!Object.hasOwn(actions, event.key)) return;
        event.preventDefault();
        activate(actions[event.key]);
      });
    });
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Connect tabs with their panels using IDs.
2. Update selection, tab order, and visibility together.
3. Move focus to the activated tab.

#### Expected output

From Overview, Right Arrow opens Schedule and focuses its tab. Tab moves into the visible panel.

#### Additional task for students

Add a third tab and test wraparound.

### 7. Modal Popup

- **Objective** — Show a modal with a clear exit and focus restoration.
- **DOM concepts** — showModal, dialog close event, focus.
- **Functional requirements** — Open the modal, support Escape, and return focus to its trigger.

#### Expected user interface

Buttons labeled `Open details`, `Close`. A dialog appears over a dimmed background when opened.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Modal Popup</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
    dialog { max-width: min(26rem, 85vw); } dialog::backdrop { background: rgb(0 0 0 / .55); }
  </style>
</head>
<body>
  <main>
    <h1>Modal Popup</h1>
    <button id="open">Open details</button><dialog id="details" aria-labelledby="dialog-title"><h2 id="dialog-title">Course details</h2>
    <p>Bring your laptop for the lab.</p>
    <form method="dialog"><button autofocus>Close</button>
    </form></dialog>
  </main>
  <script>
    const open = document.querySelector('#open');
    const modal = document.querySelector('#details');
    open.addEventListener('click', () => modal.showModal());
    modal.addEventListener('close', () => open.focus());
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Use showModal so the surrounding page becomes inert.
2. A form with method dialog closes the dialog.
3. Restore focus from the close event, including when Escape closes it.

#### Expected output

Open details focuses Close. Press Escape to return focus to Open details.

#### Additional task for students

Add a confirmation button and report the dialog’s returnValue.

### 8. Quiz Application

- **Objective** — Show questions one at a time and calculate a score.
- **DOM concepts** — input.value, hidden, focus, submit.
- **Functional requirements** — Render three questions, require a written answer, and show the final score.

#### Expected user interface

An answer field whose label shows the current question, a Next button, and a status area for feedback. The page shows one written question at a time and ends with a score.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Quiz Application</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
  </style>
</head>
<body>
  <main>
    <h1>Quiz Application</h1>
    <form>
      <label id="question" for="answer"></label>
      <input id="answer" name="answer" required>
      <button>Next</button>
    </form>
    <p id="score" role="status"></p>
  </main>
  <script>
    const questions = [
      { text: 'What does DOM stand for?', answers: ['document object model'] },
      { text: 'Which property inserts plain text?', answers: ['textcontent'] },
      { text: 'Which event tracks text entry as it happens?', answers: ['input'] }
    ];
    const form = document.querySelector('form');
    const label = document.querySelector('#question');
    const answer = form.elements.answer;
    const result = document.querySelector('#score');
    let index = 0;
    let score = 0;

    function render() {
      label.textContent = questions[index].text;
      answer.value = '';
    }

    form.addEventListener('submit', event => {
      event.preventDefault();
      const response = answer.value.trim().toLowerCase().replace(/\s+/g, ' ');
      if (!response) {
        result.textContent = 'Enter an answer to continue.';
        answer.focus();
        return;
      }
      result.textContent = '';
      if (questions[index].answers.includes(response)) score++;
      index++;
      if (index === questions.length) {
        form.hidden = true;
        result.textContent = 'Score: ' + score + ' / ' + questions.length;
        result.tabIndex = -1;
        result.focus();
      } else {
        render();
        answer.focus();
      }
    });
    render();
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Store each question with its accepted answers.
2. Set the field label to the current question.
3. Normalize the submitted text and score it.
4. Move to the next question or show the final score and focus it.

#### Expected output

Enter Document Object Model, textContent, and input to see Score: 3 / 3.

#### Additional task for students

Add a Restart button that resets the score and index.

### 9. Password Strength Checker

- **Objective** — Explain which classroom password rules have been met.
- **DOM concepts** — input, value, progress.value, textContent.
- **Functional requirements** — Update a progress indicator as four illustrative rules are met.

#### Expected user interface

Fields or indicators labeled `Password`, `Rules met`. A progress bar and a text count display how many rules pass.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Password Strength Checker</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
  </style>
</head>
<body>
  <main>
    <h1>Password Strength Checker</h1>
    <label>Password <input id="password" type="password" autocomplete="new-password">
    </label>
    <label>Rules met <progress id="meter" max="4" value="0"></progress>
    </label>
    <p id="hint">Use 12+ characters, uppercase and lowercase, a digit, and a symbol.</p><output id="result" for="password" aria-live="polite"></output>
  </main>
  <script>
    const input = document.querySelector('#password');
    const meter = document.querySelector('#meter');
    const result = document.querySelector('#result');
    const rules = [
      value => value.length >= 12,
      value => /[A-Z]/.test(value) && /[a-z]/.test(value),
      value => /[0-9]/.test(value),
      value => /[^\p{L}\p{N}\s]/u.test(value)
    ];
    input.addEventListener('input', () => {
      const met = rules.filter(rule => rule(input.value)).length;
      meter.value = met;
      result.textContent = met + ' of 4 rules met';
    });
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Represent each classroom rule with a test function.
2. Count the tests that pass and update progress and text.
3. A rules count cannot measure how hard a password is to guess.

#### Expected output

A long sample with mixed letters, a digit, and a symbol can show 4 of 4 rules met.

#### Additional task for students

Show a separate checklist item for each rule.

### 10. Search and Filter List

- **Objective** — Filter courses by a partial name.
- **DOM concepts** — input, querySelectorAll, hidden, textContent.
- **Functional requirements** — Match case-insensitively and show the number of results.

#### Expected user interface

Fields or indicators labeled `Search courses`. A result count follows the filtered course list.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Search and Filter List</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
  </style>
</head>
<body>
  <main>
    <h1>Search and Filter List</h1>
    <label>Search courses <input id="search" type="search">
    </label>
    <ul id="courses"><li>JavaScript DOM</li><li>HTML Forms</li><li>CSS Layout</li><li>JavaScript Events</li>
    </ul>
    <p id="matches" role="status">
    </p>
  </main>
  <script>
    const search = document.querySelector('#search');
    const courses = document.querySelectorAll('#courses li');
    const matches = document.querySelector('#matches');
    function filter() {
      const query = search.value.trim().toLowerCase();
      let visible = 0;
      for (const course of courses) {
        const matchesQuery = course.textContent.toLowerCase().includes(query);
        course.hidden = !matchesQuery;
        if (matchesQuery) visible++;
      }
      matches.textContent = visible + ' matching courses';
    }
    search.addEventListener('input', filter);
    filter();
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Normalize the query and each title.
2. Hide rows that do not contain the query and count the remaining results.

#### Expected output

Search JavaScript to show two courses. Clearing the input restores all four.

#### Additional task for students

Add a selector that filters by course category as well.

## Level 3 — Advanced

### 1. Student Management System

- **Objective** — Maintain a roster with editable student records.
- **DOM concepts** — submit, dataset, closest, replaceChildren.
- **Functional requirements** — Add, edit, and delete students with a program and a stable ID.

#### Expected user interface

Fields or indicators labeled `Name`, `Program`. Buttons labeled `Add student`, `Cancel edit`. Roster rows show the program and Edit and Delete actions.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Student Management System</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
  </style>
</head>
<body>
  <main>
    <h1>Student Management System</h1>
    <form>
    <label>Name <input name="student" required maxlength="80">
    </label>
    <label>Program <select name="program"><option>BCA</option><option>BSc IT</option><option>BBA</option></select>
    </label><button id="save">Add student</button><button type="reset">Cancel edit</button>
    </form>
    <ul id="roster">
    </ul>
    <p id="status" role="status">
    </p>
  </main>
  <script>
    const form = document.querySelector('form');
    const roster = document.querySelector('#roster');
    const save = document.querySelector('#save');
    const status = document.querySelector('#status');
    let students = [];
    let nextId = 1;
    let editing = null;
    function render() {
      roster.replaceChildren();
      for (const student of students) {
        const row = document.createElement('li');
        row.dataset.id = student.id;
        row.textContent = student.name + ' — ' + student.program + ' ';
        for (const action of ['Edit', 'Delete']) {
          const button = document.createElement('button');
          button.textContent = action;
          button.dataset.action = action;
          button.setAttribute('aria-label', action + ' ' + student.name);
          row.append(button, ' ');
        }
        roster.append(row);
      }
    }
    form.addEventListener('submit', event => {
      event.preventDefault();
      const name = form.elements.student.value.trim();
      if (!name) {
        status.textContent = 'Enter a name.';
        return;
      }
      const program = form.elements.program.value;
      if (editing === null) students.push({ id: nextId++, name, program });
      else Object.assign(students.find(student => student.id === editing), { name, program });
      form.reset();
      render();
      status.textContent = 'Saved ' + name + '.';
    });
    form.addEventListener('reset', () => {
      editing = null;
      save.textContent = 'Add student';
      status.textContent = '';
    });
    roster.addEventListener('click', event => {
      const button = event.target.closest('button[data-action]');
      if (!button) return;
      const id = Number(button.closest('li').dataset.id);
      const student = students.find(item => item.id === id);
      if (button.dataset.action === 'Edit') {
        editing = id;
        form.elements.student.value = student.name;
        form.elements.program.value = student.program;
        save.textContent = 'Save changes';
      } else {
        students = students.filter(item => item.id !== id);
        if (editing === id) form.reset();
        render();
        status.textContent = 'Deleted ' + student.name + '.';
      }
      form.elements.student.focus();
    });
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Use a stable ID because names can duplicate.
2. Render controls with row IDs and route their clicks through one listener.
3. Loading a record into the form enters edit mode.
4. Saving updates that record, while deleting removes it from the array.

#### Expected output

Add Mira, edit her program to BBA, and delete her. The roster updates after each action.

#### Additional task for students

Persist only the teaching roster data in Local Storage.

### 2. Expense Tracker

- **Objective** — Enter expenses and calculate a running total.
- **DOM concepts** — submit, input.valueAsNumber, dataset, createElement.
- **Functional requirements** — Add itemized expenses, remove an entry, and calculate money in whole paise.

#### Expected user interface

Fields or indicators labeled `Description`, `Amount (?)`. Buttons labeled `Add expense`. The expense list and running total appear below the entry form.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Expense Tracker</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
  </style>
</head>
<body>
  <main>
    <h1>Expense Tracker</h1>
    <form>
    <label>Description <input name="description" maxlength="100" required>
    </label>
    <label>Amount (₹) <input name="amount" type="number" min="0.01" max="1000000" step="0.01" required>
    </label><button>Add expense</button>
    </form>
    <ul id="expenses">
    </ul>
    <p>Total <output id="total"></output>
    </p>
  </main>
  <script>
    const form = document.querySelector('form');
    const list = document.querySelector('#expenses');
    const total = document.querySelector('#total');
    const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });
    const expenses = new Map();
    let nextId = 1;
    function updateTotal() {
      const paise = Array.from(expenses.values()).reduce((sum, entry) => sum + entry.paise, 0);
      total.textContent = money.format(paise / 100);
    }
    form.addEventListener('submit', event => {
      event.preventDefault();
      const title = form.elements.description.value.trim();
      if (!title) {
        form.elements.description.focus();
        return;
      }
      const paise = Math.round(form.elements.amount.valueAsNumber * 100);
      const id = nextId++;
      expenses.set(id, { title, paise });
      const row = document.createElement('li');
      const remove = document.createElement('button');
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label', 'Remove ' + title);
      remove.addEventListener('click', () => {
        expenses.delete(id);
        row.remove();
        updateTotal();
        form.elements.description.focus();
      });
      row.append(title + ' — ' + money.format(paise / 100) + ' ', remove);
      list.append(row);
      updateTotal();
      form.reset();
    });
    updateTotal();
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Validate the amount with the form.
2. Convert rupees to paise before storing an expense.
3. Recalculate and format the total after every add or delete.

#### Expected output

Add Tea at 25 and Lunch at 120. Total shows ₹145.00. Remove Tea to show ₹120.00.

#### Additional task for students

Add categories and calculate a separate subtotal for each category.

### 3. Shopping Cart

- **Objective** — Add products and manage quantities independently.
- **DOM concepts** — data attributes, click delegation, replaceChildren, output.
- **Functional requirements** — Increment quantities, remove units, and update the price total.

#### Expected user interface

Buttons labeled `Add pen (?15)`, `Add notebook (?60)`. The current cart and price total appear below the catalogue.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Shopping Cart</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
  </style>
</head>
<body>
  <main>
    <h1>Shopping Cart</h1>
    <section id="catalog" aria-label="Product catalogue"><button data-product="pen">Add pen (₹15)</button><button data-product="book">Add notebook (₹60)</button>
    </section>
    <ul id="cart">
    </ul>
    <p>Total <output id="total"></output>
    </p>
  </main>
  <script>
    const catalog = document.querySelector('#catalog');
    const cartList = document.querySelector('#cart');
    const total = document.querySelector('#total');
    const products = { pen: { label: 'Pen', price: 15 }, book: { label: 'Notebook', price: 60 } };
    const quantities = new Map();
    function render(focusProduct = null) {
      cartList.replaceChildren();
      let sum = 0;
      for (const [id, quantity] of quantities) {
        const product = products[id];
        sum += product.price * quantity;
        const li = document.createElement('li');
        const button = document.createElement('button');
        button.dataset.decrement = id;
        button.textContent = 'Remove one';
        button.setAttribute('aria-label', 'Remove one ' + product.label);
        li.append(product.label + ' × ' + quantity + ' ', button);
        cartList.append(li);
        if (id === focusProduct) button.focus();
      }
      total.textContent = '₹' + sum;
    }
    catalog.addEventListener('click', event => {
      const button = event.target.closest('[data-product]');
      if (!button) return;
      const id = button.dataset.product;
      quantities.set(id, (quantities.get(id) ?? 0) + 1);
      render();
    });
    cartList.addEventListener('click', event => {
      const button = event.target.closest('[data-decrement]');
      if (!button) return;
      const id = button.dataset.decrement;
      const remaining = quantities.get(id) - 1;
      if (remaining) quantities.set(id, remaining);
      else quantities.delete(id);
      render(id);
      if (!remaining) catalog.querySelector('[data-product="' + id + '"]').focus();
    });
    render();
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Use the product IDs to map cart quantities to prices.
2. Rebuild cart rows and totals from that data.
3. Restore focus if a rerender removed the focused control.

#### Expected output

Add two pens and one notebook to show ₹90. Remove a pen to show ₹75.

#### Additional task for students

Show total item count and provide an Empty cart button.

### 4. Dynamic Billing System

- **Objective** — Generate an itemized bill with a discount.
- **DOM concepts** — form submission, insertRow, insertCell, event delegation.
- **Functional requirements** — Add and remove bill lines, validate quantities and prices, and apply a whole-percent discount.

#### Expected user interface

Fields or indicators labeled `Item`, `Quantity`, `Unit price (?)`, `Discount %`. Buttons labeled `Add line`. A table shows quantities, unit prices, line totals, and removal actions. The amount due appears below it.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Dynamic Billing System</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
  </style>
</head>
<body>
  <main>
    <h1>Dynamic Billing System</h1>
    <form>
      <label>Item <input name="lineItem" required></label>
      <label>Quantity <input name="qty" type="number" min="1" max="1000" required></label>
      <label>Unit price (₹) <input name="price" type="number" min="0.01" max="100000" step="0.01" required></label>
      <button>Add line</button>
    </form>
    <label>Discount % <input id="discount" type="number" min="0" max="100" value="0">
    </label>
    <table><caption>Bill lines</caption><thead><tr><th>Item</th><th>Qty</th><th>Unit price</th><th>Line total</th><th>Action</th></tr></thead><tbody></tbody>
    </table>
    <p><output id="totals" aria-live="polite"></output>
    </p>
  </main>
  <script>
    const form = document.querySelector('form');
    const tableBody = document.querySelector('tbody');
    const discount = document.querySelector('#discount');
    const totals = document.querySelector('#totals');
    const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });
    const format = paise => money.format(paise / 100);
    let subtotal = 0;
    function update() {
      if (!discount.validity.valid || Number.isNaN(discount.valueAsNumber)) {
        totals.textContent = 'Enter a whole discount from 0 to 100.';
        return;
      }
      const deduction = Math.round(subtotal * discount.valueAsNumber / 100);
      totals.textContent = 'Subtotal ' + format(subtotal) + ' · Discount ' + format(deduction) + ' · Due ' + format(subtotal - deduction);
    }
    form.addEventListener('submit', event => {
      event.preventDefault();
      const { lineItem, qty, price } = form.elements;
      const label = lineItem.value.trim();
      if (!label) return;
      const unit = Math.round(price.valueAsNumber * 100);
      const line = unit * qty.valueAsNumber;
      const row = tableBody.insertRow();
      row.dataset.paise = line;
      for (const value of [label, qty.value, format(unit), format(line)]) {
        row.insertCell().textContent = value;
      }
      const remove = document.createElement('button');
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label', 'Remove ' + label);
      row.insertCell().append(remove);
      subtotal += line;
      update();
      form.reset();
    });
    tableBody.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      const row = button.closest('tr');
      subtotal -= Number(row.dataset.paise);
      row.remove();
      update();
      form.elements.lineItem.focus();
    });
    discount.addEventListener('input', update);
    update();
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Convert each unit price to paise and multiply by the quantity.
2. Keep the line amount with its row for removal.
3. Round the discount once to the nearest paise.

#### Expected output

Two books at ₹50 give ₹100.00. A 10% discount sets the due amount to ₹90.00.

#### Additional task for students

Add a tax field and document whether it applies before or after the discount.

### 5. Product Management System

- **Objective** — Track stock and filter the catalogue.
- **DOM concepts** — template.content, input, data attributes, replaceChildren.
- **Functional requirements** — Add products with stock, search labels, and update stock without going below zero.

#### Expected user interface

Fields or indicators labeled `Product`, `Stock`, `Filter`. Buttons labeled `Add product`, `Sell one`, `Restock one`. Each product card displays a stock count and two stock actions.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Product Management System</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
    article { padding: .75rem; border: 1px solid; margin-block: .6rem; }
  </style>
</head>
<body>
  <main>
    <h1>Product Management System</h1>
    <form>
    <label>Product <input name="product" maxlength="70" required>
    </label>
    <label>Stock <input name="stock" type="number" min="0" max="10000" required>
    </label><button>Add product</button>
    </form>
    <label>Filter <input id="filter" type="search">
    </label>
    <section id="products" aria-label="Products">
    </section>
    <template id="card">
    <article><h2></h2>
    <p>
    </p><button data-step="-1">Sell one</button><button data-step="1">Restock one</button>
    </article>
    </template>
  </main>
  <script>
    const form = document.querySelector('form');
    const filter = document.querySelector('#filter');
    const cards = document.querySelector('#products');
    const template = document.querySelector('#card');
    const products = new Map();
    let nextId = 1;
    function render() {
      const query = filter.value.trim().toLowerCase();
      const fragment = document.createDocumentFragment();
      for (const [id, product] of products) {
        if (!product.label.toLowerCase().includes(query)) continue;
        const card = template.content.cloneNode(true);
        const article = card.querySelector('article');
        article.dataset.id = id;
        article.querySelector('h2').textContent = product.label;
        updateCard(article, product);
        fragment.append(card);
      }
      cards.replaceChildren(fragment);
    }
    function updateCard(card, product) {
      card.querySelector('p').textContent = 'Stock: ' + product.stock;
      card.querySelector('[data-step="-1"]').disabled = product.stock <= 0;
      card.querySelector('[data-step="1"]').disabled = product.stock >= 10000;
    }
    form.addEventListener('submit', event => {
      event.preventDefault();
      const label = form.elements.product.value.trim();
      if (!label) return;
      products.set(String(nextId++), { label, stock: form.elements.stock.valueAsNumber });
      form.reset();
      filter.value = '';
      render();
    });
    cards.addEventListener('click', event => {
      const button = event.target.closest('button[data-step]');
      if (!button) return;
      const card = button.closest('article');
      const product = products.get(card.dataset.id);
      product.stock += Number(button.dataset.step);
      updateCard(card, product);
      if (button.disabled) card.querySelector('button:not(:disabled)').focus();
    });
    filter.addEventListener('input', render);
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Keep stock in product records.
2. Clone one template per matching product.
3. Route stock adjustments by card ID and update just that card, disabling unavailable actions.

#### Expected output

Add Pen with stock 1. Sell one to reach 0 and disable that control. Restock re-enables it.

#### Additional task for students

Add a low-stock filter without changing the stored values.

### 6. Drag and Drop Task Board

- **Objective** — Move tasks between two workflow columns.
- **DOM concepts** — dragstart, dragover, drop, dataTransfer, append, closest.
- **Functional requirements** — Move a card with drag-and-drop or an ordinary keyboard-accessible button.

#### Expected user interface

Buttons labeled `Move to Done`, `Move to Done`. Two labeled columns show task cards with a Move button.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Drag and Drop Task Board</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
    #board { display: grid; grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr)); gap: 1rem; } [data-column] { padding: 1rem 1.5rem; min-height: 6rem; border: 1px dashed; }
  </style>
</head>
<body>
  <main>
    <h1>Drag and Drop Task Board</h1>
    <div id="board">
    <section><h2>To do</h2>
    <ul id="todo" data-column><li id="task-a" draggable="true">Study events <button type="button">Move to Done</button></li><li id="task-b" draggable="true">Build a form <button type="button">Move to Done</button></li>
    </ul>
    </section>
    <section><h2>Done</h2>
    <ul id="done" data-column>
    </ul>
    </section>
    </div>
    <p id="status" role="status">
    </p>
  </main>
  <script>
    const board = document.querySelector('#board');
    const todo = document.querySelector('#todo');
    const done = document.querySelector('#done');
    let draggedCard = null;
    function move(card, destination) {
      if (card.parentElement === destination) return;
      destination.append(card);
      const isDone = destination === done;
      card.querySelector('button').textContent = isDone ? 'Move to To do' : 'Move to Done';
      document.querySelector('#status').textContent = 'Task moved to ' + (isDone ? 'Done.' : 'To do.');
    }
    board.addEventListener('dragstart', event => {
      const card = event.target.closest('li[draggable]');
      if (!card) return;
      draggedCard = card;
      event.dataTransfer.setData('text/plain', card.id);
      event.dataTransfer.effectAllowed = 'move';
    });
    board.addEventListener('dragover', event => {
      if (draggedCard && event.target.closest('[data-column]')) event.preventDefault();
    });
    board.addEventListener('drop', event => {
      const column = event.target.closest('[data-column]');
      if (!column || !draggedCard) return;
      event.preventDefault();
      if (event.dataTransfer.getData('text/plain') === draggedCard.id) move(draggedCard, column);
    });
    board.addEventListener('dragend', () => { draggedCard = null; });
    board.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      const card = button.closest('li');
      move(card, card.parentElement === todo ? done : todo);
      button.focus();
    });
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Mark the cards draggable.
2. Keep the dragged card reference and allow drops only in valid columns.
3. Both input methods call the same move function, which appends the existing card and updates its button.

#### Expected output

Drag Study events to Done. Its button can move it back using Enter or Space.

#### Additional task for students

Add an In progress column and a focusable destination selector.

### 7. Attendance Management System

- **Objective** — Mark attendance and keep separate daily records.
- **DOM concepts** — change delegation, checked, dataset, replaceChildren.
- **Functional requirements** — Choose a date, mark students present, and keep that date’s attendance in browser storage.

#### Expected user interface

Fields or indicators labeled `Date`. A checkbox roster follows the date field, with a live summary below it.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Attendance Management System</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
    #roster label { display: block; margin: .5rem 0; }
  </style>
</head>
<body>
  <main>
    <h1>Attendance Management System</h1>
    <label>Date <input id="day" type="date" required>
    </label>
    <fieldset><legend>Mark students present</legend>
    <div id="roster">
    </div>
    </fieldset>
    <p id="summary" role="status">
    </p>
    <p id="storage" role="status">
    </p>
  </main>
  <script>
    const day = document.querySelector('#day');
    const roster = document.querySelector('#roster');
    const summary = document.querySelector('#summary');
    const storageStatus = document.querySelector('#storage');
    const students = [{ id: '101', name: 'Mira' }, { id: '102', name: 'Dev' }, { id: '103', name: 'Asha' }];
    const key = 'appxwind-attendance-v1';
    const records = new Map();
    const today = new Date();
    day.value = [today.getFullYear(), today.getMonth() + 1, today.getDate()]
      .map(part => String(part).padStart(2, '0')).join('-');
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? '{}');
      for (const [date, values] of Object.entries(saved ?? {})) {
        if (Array.isArray(values)) records.set(date, new Set(values.filter(id => students.some(student => student.id === id))));
      }
    } catch {
      storageStatus.textContent = 'Saved attendance is unavailable.';
    }
    function showSummary(present) {
      summary.textContent = present.size + ' of ' + students.length + ' present';
    }
    function render() {
      roster.replaceChildren();
      if (!day.value) {
        summary.textContent = 'Choose a date.';
        return;
      }
      const present = records.get(day.value) ?? new Set();
      for (const student of students) {
        const label = document.createElement('label');
        const input = document.createElement('input');
        input.type = 'checkbox';
        input.dataset.id = student.id;
        input.checked = present.has(student.id);
        label.append(input, ' ' + student.name);
        roster.append(label);
      }
      showSummary(present);
    }
    day.addEventListener('change', render);
    roster.addEventListener('change', event => {
      const input = event.target;
      if (!input.matches('input[data-id]') || !day.value) return;
      const present = records.get(day.value) ?? new Set();
      if (input.checked) present.add(input.dataset.id);
      else present.delete(input.dataset.id);
      records.set(day.value, present);
      showSummary(present);
      try {
        const saved = Object.fromEntries(Array.from(records, ([date, ids]) => [date, [...ids]]));
        localStorage.setItem(key, JSON.stringify(saved));
        storageStatus.textContent = '';
      } catch {
        storageStatus.textContent = 'Changes are available for this session only.';
      }
    });
    render();
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Group attendance by the date field?s local date value.
2. Use a set of IDs to count each student once.
3. Serialize the sets as arrays for Local Storage, and load each date?s choices when the date changes.

#### Expected output

Mark two students today. Another date starts empty. Switch back to see the same two marks.

#### Additional task for students

Add a button to export a selected date’s attendance as plain text.

### 8. Notes Application

- **Objective** — Save short notes locally and allow editing or deletion.
- **DOM concepts** — form, dataset, closest, textContent.
- **Functional requirements** — Add, edit, and delete notes. Restore saved notes when storage is available.

#### Expected user interface

Fields or indicators labeled `Note`. Buttons labeled `Add note`, `Cancel edit`. Saved notes appear in a list with per-note Edit and Delete actions.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Notes Application</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
    #notes p { white-space: pre-wrap; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <main>
    <h1>Notes Application</h1>
    <form>
    <label for="note">Note</label><textarea id="note" name="note" required maxlength="500"></textarea><button id="save">Add note</button><button type="reset">Cancel edit</button>
    </form>
    <ul id="notes">
    </ul>
    <p id="status" role="status">
    </p>
  </main>
  <script>
    const form = document.querySelector('form');
    const list = document.querySelector('#notes');
    const save = document.querySelector('#save');
    const status = document.querySelector('#status');
    const key = 'appxwind-notes-v1';
    let notes = [];
    let editing = null;
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? '[]');
      if (Array.isArray(saved)) {
        notes = saved.filter(note => note && Number.isSafeInteger(note.id) && typeof note.text === 'string');
      }
    } catch {
      status.textContent = 'Saved notes could not be read.';
    }
    let nextId = notes.reduce((highest, note) => Math.max(highest, note.id), 0) + 1;
    function persist() {
      try {
        localStorage.setItem(key, JSON.stringify(notes));
        status.textContent = 'Notes saved.';
      } catch {
        status.textContent = 'Notes are available for this session only.';
      }
    }
    function render() {
      list.replaceChildren();
      for (const note of notes) {
        const row = document.createElement('li');
        row.dataset.id = note.id;
        const text = document.createElement('p');
        text.textContent = note.text;
        row.append(text);
        for (const action of ['Edit', 'Delete']) {
          const button = document.createElement('button');
          button.textContent = action;
          button.dataset.action = action;
          button.setAttribute('aria-label', action + ' note ' + note.id);
          row.append(button, ' ');
        }
        list.append(row);
      }
    }
    form.addEventListener('submit', event => {
      event.preventDefault();
      const text = form.elements.note.value.trim();
      if (!text) return;
      if (editing === null) notes.push({ id: nextId++, text });
      else notes.find(note => note.id === editing).text = text;
      form.reset();
      render();
      persist();
    });
    form.addEventListener('reset', () => {
      editing = null;
      save.textContent = 'Add note';
    });
    list.addEventListener('click', event => {
      const button = event.target.closest('button[data-action]');
      if (!button) return;
      const id = Number(button.closest('li').dataset.id);
      if (button.dataset.action === 'Edit') {
        editing = id;
        form.elements.note.value = notes.find(note => note.id === id).text;
        save.textContent = 'Save changes';
      } else {
        notes = notes.filter(note => note.id !== id);
        if (editing === id) form.reset();
        render();
        persist();
      }
      form.elements.note.focus();
    });
    render();
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Read and validate the saved record shape.
2. Use IDs to locate the note being edited.
3. Rebuild the list as plain text and save JSON after editing the array.

#### Expected output

Add a note with angle brackets. It displays as text and reappears after a reload with storage available.

#### Additional task for students

Add a search field and a clear way to leave search mode.

### 9. Dynamic Dashboard

- **Objective** — Calculate summary values from a filtered dataset.
- **DOM concepts** — change, replaceChildren, createElement, meter.value.
- **Functional requirements** — Filter by course and display totals, completions, and completion rates.

#### Expected user interface

Fields or indicators labeled `Course`. The completion count and a labeled meter for each course appear below the filter.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Dynamic Dashboard</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
    meter { inline-size: min(15rem, 45vw); }
  </style>
</head>
<body>
  <main>
    <h1>Dynamic Dashboard</h1>
    <label>Course <select id="filter"><option value="all">All</option><option>DOM</option><option>CSS</option></select>
    </label>
    <p id="summary" role="status">
    </p>
    <ul id="chart" aria-label="Completion by course">
    </ul>
  </main>
  <script>
    const enrollment = [
      { course: 'DOM', complete: true }, { course: 'DOM', complete: false },
      { course: 'DOM', complete: true }, { course: 'CSS', complete: false },
      { course: 'CSS', complete: true }
    ];
    const filter = document.querySelector('#filter');
    const summary = document.querySelector('#summary');
    const chart = document.querySelector('#chart');
    function render() {
      const rows = enrollment.filter(row => filter.value === 'all' || row.course === filter.value);
      const completed = rows.filter(row => row.complete).length;
      summary.textContent = completed + ' completed out of ' + rows.length + ' enrollments';
      chart.replaceChildren();
      for (const course of new Set(rows.map(row => row.course))) {
        const records = rows.filter(row => row.course === course);
        const percentage = Math.round(records.filter(row => row.complete).length / records.length * 100);
        const item = document.createElement('li');
        const label = document.createElement('label');
        const meter = document.createElement('meter');
        meter.min = 0;
        meter.max = 100;
        meter.value = percentage;
        label.append(course + ' ' + percentage + '% ', meter);
        item.append(label);
        chart.append(item);
      }
    }
    filter.addEventListener('change', render);
    render();
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Filter once at the start of the render.
2. Count completed enrollments and group visible records by course.
3. Display each percentage in text and in a native meter.

#### Expected output

All shows 3 completed out of 5 enrollments. DOM shows 2 out of 3 and a 67% meter.

#### Additional task for students

Add a count of incomplete enrollments and handle a course with no records.

### 10. Employee Management System

- **Objective** — Add and update records with a department filter.
- **DOM concepts** — FormData, dataset, replaceChildren, closest, submit.
- **Functional requirements** — Maintain unique employee IDs, edit department and name, remove records, and filter the table.

#### Expected user interface

Fields or indicators labeled `Employee ID`, `Name`, `Department`, `Filter department`. Buttons labeled `Add employee`, `Cancel edit`. A department filter sits above a table with Edit and Delete actions.

#### Complete HTML, CSS, and JavaScript

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Employee Management System</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef2f7; color: #182230; font: 1rem/1.5 system-ui, sans-serif; }
    main { width: min(60rem, 94%); margin: 2rem auto; padding: clamp(1rem, 4vw, 2rem); background: #fff; border-radius: .75rem; overflow-wrap: anywhere; }
    h1 { margin-top: 0; }
    label { display: block; margin: .55rem 0; }
    button, input, select, textarea { font: inherit; max-width: 100%; }
    button { margin: .25rem .25rem .25rem 0; cursor: pointer; }
    button:disabled { cursor: default; }
    img { max-inline-size: 100%; height: auto; }
    [hidden] { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: .35rem; border: 1px solid #aab7c4; text-align: start; }
    :focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
  </style>
</head>
<body>
  <main>
    <h1>Employee Management System</h1>
    <form>
    <label>Employee ID <input name="employeeId" required pattern="[A-Za-z0-9]+">
    </label>
    <label>Name <input name="employee" required maxlength="80">
    </label>
    <label>Department <select name="department"><option>IT</option><option>Accounts</option><option>HR</option></select>
    </label><button id="save">Add employee</button><button type="reset">Cancel edit</button>
    </form>
    <label>Filter department <select id="filter"><option value="all">All</option><option>IT</option><option>Accounts</option><option>HR</option></select>
    </label>
    <table><caption>Employees</caption><thead><tr><th>ID</th><th>Name</th><th>Department</th><th>Action</th></tr></thead><tbody></tbody>
    </table>
    <p id="status" role="status">
    </p>
  </main>
  <script>
    const form = document.querySelector('form');
    const filter = document.querySelector('#filter');
    const body = document.querySelector('tbody');
    const save = document.querySelector('#save');
    const status = document.querySelector('#status');
    const employees = new Map();
    let editing = null;
    function render() {
      body.replaceChildren();
      for (const [id, record] of employees) {
        if (filter.value !== 'all' && filter.value !== record.department) continue;
        const row = body.insertRow();
        row.dataset.id = id;
        for (const text of [id, record.name, record.department]) row.insertCell().textContent = text;
        const actions = row.insertCell();
        for (const action of ['Edit', 'Delete']) {
          const button = document.createElement('button');
          button.dataset.action = action;
          button.textContent = action;
          button.setAttribute('aria-label', action + ' ' + record.name);
          actions.append(button, ' ');
        }
      }
    }
    form.addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(form);
      const id = data.get('employeeId').toUpperCase();
      const name = data.get('employee').trim();
      if (!name) {
        status.textContent = 'Enter an employee name.';
        return;
      }
      if (editing === null && employees.has(id)) {
        status.textContent = 'That employee ID already exists.';
        return;
      }
      employees.set(id, { name, department: data.get('department') });
      form.reset();
      filter.value = 'all';
      render();
      status.textContent = 'Saved ' + name + '.';
    });
    form.addEventListener('reset', () => {
      editing = null;
      form.elements.employeeId.readOnly = false;
      save.textContent = 'Add employee';
      status.textContent = '';
    });
    body.addEventListener('click', event => {
      const button = event.target.closest('button[data-action]');
      if (!button) return;
      const id = button.closest('tr').dataset.id;
      const record = employees.get(id);
      if (button.dataset.action === 'Edit') {
        editing = id;
        form.elements.employeeId.value = id;
        form.elements.employeeId.readOnly = true;
        form.elements.employee.value = record.name;
        form.elements.department.value = record.department;
        save.textContent = 'Save changes';
      } else {
        employees.delete(id);
        if (editing === id) form.reset();
        render();
        status.textContent = 'Deleted ' + record.name + '.';
      }
      form.elements.employee.focus();
    });
    filter.addEventListener('change', render);
  </script>
</body>
</html>
```

#### Step-by-step explanation

1. Normalize the employee ID before using it as the map key.
2. Keep the ID read-only while editing so an update targets the same record.
3. Rebuild table rows after changes, using the department selection to decide which rows to include.

#### Expected output

Add E01 for Mira in IT. A second E01 is rejected. Edit the department to HR and test both department filters.

#### Additional task for students

Add a name search and a separate count for the departments.

## Real-world example

The Student Management System maps a stable record ID to an edit or delete action in the same way a course coordinator can update one entry in a roster. The Expense Tracker and Billing System calculate in paise so amounts are stored and summed as integers.

## Common mistakes

- Reading a number input as a string and accidentally joining two values.
- Rebuilding a list while keeping a reference to an element that was removed.
- Losing keyboard focus when replacing the currently active control.
- Using browser storage as the only copy of important data.

## Best practices

Keep records in a predictable data structure, use native controls, update visible feedback after each action, and insert user-entered text through `textContent` or text nodes. Keep storage failures recoverable and label controls so they can be used from the keyboard.

## Student practical tasks

After completing the project extensions, pick one application. Write a test checklist for its empty, valid, and invalid input states. Run the checklist with the mouse and keyboard. Add one feature that changes data and verify its effect on the rendered interface.

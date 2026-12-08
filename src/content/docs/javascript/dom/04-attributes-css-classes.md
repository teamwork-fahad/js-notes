---
title: "DOM Attributes, CSS, and Classes"
description: "Update HTML attributes, inline styles, and CSS classes."
sidebar:
  order: 4
---

## Introduction

Update HTML attributes, inline styles, and CSS classes.

## Definition

An attribute is a value in HTML markup. A DOM property is a JavaScript member. Some properties reflect attributes. Others represent current state.

## Why is it required?

Change attributes for resources and metadata, properties for control state, and classes for visual states defined in CSS.

## How does it work?

Use `getAttribute()` to read markup. For example, `link.getAttribute('href')` can return a relative path while `link.href` resolves it against the page URL. Boolean HTML attributes are true whenever present, including `disabled="false"`. A checkbox’s `checked` property tracks its current state. Its `checked` attribute sets its default. An option’s `selected` property tracks current selection.

Inline styles are declarations on the element. The computed style includes applicable stylesheet rules. CSS classes let one change activate several declarations.

## Syntax, parameters, return values, and examples

:::tip
Save each HTML block in a fresh `example.html` file and open it in a browser. Open the developer console for examples that use `console.log()`.
:::

### getAttribute()

```javascript
element.getAttribute(name)
```

Returns the attribute string or `null` when absent.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  .active { font-weight: bold; }
  .dark { background: #111; color: #fff; }
  .large { font-size: 1.3rem; }
</style>
<p id="card" class="active" data-course-id="JS01">JavaScript</p>
<a id="link" href="#start">Start</a>
<img id="photo" alt="Course badge" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
<input id="field" type="text" value="123">
<input id="paid" type="checkbox">
<select id="course"><option>HTML</option><option>JavaScript</option></select>
<script>
  const card = document.querySelector('#card');
  console.log(card.getAttribute('data-course-id'));
</script>
```

**Expected output** — `JS01`.

### setAttribute()

```javascript
element.setAttribute(name, value)
```

Creates or replaces an attribute. Values become strings. The method returns `undefined`.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  .active { font-weight: bold; }
  .dark { background: #111; color: #fff; }
  .large { font-size: 1.3rem; }
</style>
<p id="card" class="active" data-course-id="JS01">JavaScript</p>
<a id="link" href="#start">Start</a>
<img id="photo" alt="Course badge" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
<input id="field" type="text" value="123">
<input id="paid" type="checkbox">
<select id="course"><option>HTML</option><option>JavaScript</option></select>
<script>
  const card = document.querySelector('#card');
  card.setAttribute('title', 'Beginner course');
  console.log(card.title);
</script>
```

**Expected output** — `Beginner course`.

### removeAttribute()

```javascript
element.removeAttribute(name)
```

Removes the named attribute and returns `undefined`. A missing name is harmless.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  .active { font-weight: bold; }
  .dark { background: #111; color: #fff; }
  .large { font-size: 1.3rem; }
</style>
<p id="card" class="active" data-course-id="JS01">JavaScript</p>
<a id="link" href="#start">Start</a>
<img id="photo" alt="Course badge" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
<input id="field" type="text" value="123">
<input id="paid" type="checkbox">
<select id="course"><option>HTML</option><option>JavaScript</option></select>
<script>
  const card = document.querySelector('#card');
  card.removeAttribute('data-course-id');
  console.log(card.getAttribute('data-course-id'));
</script>
```

**Expected output** — `null`.

### hasAttribute()

```javascript
element.hasAttribute(name)
```

Returns whether the named attribute exists.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  .active { font-weight: bold; }
  .dark { background: #111; color: #fff; }
  .large { font-size: 1.3rem; }
</style>
<p id="card" class="active" data-course-id="JS01">JavaScript</p>
<a id="link" href="#start">Start</a>
<img id="photo" alt="Course badge" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
<input id="field" type="text" value="123">
<input id="paid" type="checkbox">
<select id="course"><option>HTML</option><option>JavaScript</option></select>
<script>
  const card = document.querySelector('#card');
  console.log(card.hasAttribute('class'));
</script>
```

**Expected output** — `true`.

### toggleAttribute()

```javascript
element.toggleAttribute(name, force)
```

Toggles presence. Supply an optional boolean to force presence or absence. Returns whether the attribute is present afterward.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  .active { font-weight: bold; }
  .dark { background: #111; color: #fff; }
  .large { font-size: 1.3rem; }
</style>
<p id="card" class="active" data-course-id="JS01">JavaScript</p>
<a id="link" href="#start">Start</a>
<img id="photo" alt="Course badge" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
<input id="field" type="text" value="123">
<input id="paid" type="checkbox">
<select id="course"><option>HTML</option><option>JavaScript</option></select>
<script>
  const card = document.querySelector('#card');
  console.log(card.toggleAttribute('hidden', true));
</script>
```

**Expected output** — `true`. The card disappears.

### Image source

```javascript
image.src = url
```

Set the `src` property to load a new image. Update `alt` if its meaning changes.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  .active { font-weight: bold; }
  .dark { background: #111; color: #fff; }
  .large { font-size: 1.3rem; }
</style>
<p id="card" class="active" data-course-id="JS01">JavaScript</p>
<a id="link" href="#start">Start</a>
<img id="photo" alt="Course badge" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
<input id="field" type="text" value="123">
<input id="paid" type="checkbox">
<select id="course"><option>HTML</option><option>JavaScript</option></select>
<script>
  const card = document.querySelector('#card');
  const photo = document.querySelector('#photo');
  photo.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><circle cx="20" cy="20" r="18" fill="teal"/></svg>');
  photo.alt = 'Teal course badge';
</script>
```

**Expected output** — A teal badge appears.

### Link destination

```javascript
link.href = url
```

Assign a trusted URL. Read the markup value separately if you need to preserve its relative form.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  .active { font-weight: bold; }
  .dark { background: #111; color: #fff; }
  .large { font-size: 1.3rem; }
</style>
<p id="card" class="active" data-course-id="JS01">JavaScript</p>
<a id="link" href="#start">Start</a>
<img id="photo" alt="Course badge" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
<input id="field" type="text" value="123">
<input id="paid" type="checkbox">
<select id="course"><option>HTML</option><option>JavaScript</option></select>
<script>
  const card = document.querySelector('#card');
  const link = document.querySelector('#link');
  link.href = '#card';
  console.log(link.getAttribute('href'));
</script>
```

**Expected output** — `#card`.

### Input type

```javascript
input.type = type
```

Assign a supported input type. The browser may sanitize the existing value to suit the new type.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  .active { font-weight: bold; }
  .dark { background: #111; color: #fff; }
  .large { font-size: 1.3rem; }
</style>
<p id="card" class="active" data-course-id="JS01">JavaScript</p>
<a id="link" href="#start">Start</a>
<img id="photo" alt="Course badge" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
<input id="field" type="text" value="123">
<input id="paid" type="checkbox">
<select id="course"><option>HTML</option><option>JavaScript</option></select>
<script>
  const card = document.querySelector('#card');
  const field = document.querySelector('#field');
  field.type = 'number';
  console.log(field.valueAsNumber);
</script>
```

**Expected output** — `123` as a number.

### Disabled property

```javascript
control.disabled = boolean
```

A disabled form control cannot be edited normally and is omitted from submitted form data.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  .active { font-weight: bold; }
  .dark { background: #111; color: #fff; }
  .large { font-size: 1.3rem; }
</style>
<p id="card" class="active" data-course-id="JS01">JavaScript</p>
<a id="link" href="#start">Start</a>
<img id="photo" alt="Course badge" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
<input id="field" type="text" value="123">
<input id="paid" type="checkbox">
<select id="course"><option>HTML</option><option>JavaScript</option></select>
<script>
  const card = document.querySelector('#card');
  document.querySelector('#field').disabled = true;
</script>
```

**Expected output** — The field becomes disabled.

### Checked property

```javascript
checkbox.checked = boolean
```

Updates whether the checkbox is currently ticked.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  .active { font-weight: bold; }
  .dark { background: #111; color: #fff; }
  .large { font-size: 1.3rem; }
</style>
<p id="card" class="active" data-course-id="JS01">JavaScript</p>
<a id="link" href="#start">Start</a>
<img id="photo" alt="Course badge" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
<input id="field" type="text" value="123">
<input id="paid" type="checkbox">
<select id="course"><option>HTML</option><option>JavaScript</option></select>
<script>
  const card = document.querySelector('#card');
  document.querySelector('#paid').checked = true;
</script>
```

**Expected output** — The checkbox is ticked.

### Selected property

```javascript
option.selected = boolean
```

Changes the selected state of an option.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  .active { font-weight: bold; }
  .dark { background: #111; color: #fff; }
  .large { font-size: 1.3rem; }
</style>
<p id="card" class="active" data-course-id="JS01">JavaScript</p>
<a id="link" href="#start">Start</a>
<img id="photo" alt="Course badge" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
<input id="field" type="text" value="123">
<input id="paid" type="checkbox">
<select id="course"><option>HTML</option><option>JavaScript</option></select>
<script>
  const card = document.querySelector('#card');
  document.querySelector('#course').options[1].selected = true;
</script>
```

**Expected output** — The dropdown displays JavaScript.

### dataset

```javascript
element.dataset.courseId
```

`data-course-id` maps to `dataset.courseId`. Values are strings. Use `delete` to remove a data attribute.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  .active { font-weight: bold; }
  .dark { background: #111; color: #fff; }
  .large { font-size: 1.3rem; }
</style>
<p id="card" class="active" data-course-id="JS01">JavaScript</p>
<a id="link" href="#start">Start</a>
<img id="photo" alt="Course badge" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
<input id="field" type="text" value="123">
<input id="paid" type="checkbox">
<select id="course"><option>HTML</option><option>JavaScript</option></select>
<script>
  const card = document.querySelector('#card');
  card.dataset.courseId = 'JS02';
  console.log(card.getAttribute('data-course-id'));
</script>
```

**Expected output** — `JS02`.

### Inline styles

```javascript
element.style.backgroundColor = value
```

Use camelCase for standard CSS properties. Include units where needed.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  .active { font-weight: bold; }
  .dark { background: #111; color: #fff; }
  .large { font-size: 1.3rem; }
</style>
<p id="card" class="active" data-course-id="JS01">JavaScript</p>
<a id="link" href="#start">Start</a>
<img id="photo" alt="Course badge" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
<input id="field" type="text" value="123">
<input id="paid" type="checkbox">
<select id="course"><option>HTML</option><option>JavaScript</option></select>
<script>
  const card = document.querySelector('#card');
  card.style.color = 'white';
  card.style.backgroundColor = 'teal';
  card.style.fontSize = '24px';
  card.style.width = '180px';
  card.style.height = '45px';
  card.style.border = '2px solid navy';
</script>
```

**Expected output** — A teal box with white text and a navy border.

### Display and visibility

```javascript
element.style.display = 'none'
```

`display: none` removes the layout box. `visibility: hidden` keeps its space. Use the `hidden` property for simple disclosure and keep CSS compatible with it.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  .active { font-weight: bold; }
  .dark { background: #111; color: #fff; }
  .large { font-size: 1.3rem; }
</style>
<p id="card" class="active" data-course-id="JS01">JavaScript</p>
<a id="link" href="#start">Start</a>
<img id="photo" alt="Course badge" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
<input id="field" type="text" value="123">
<input id="paid" type="checkbox">
<select id="course"><option>HTML</option><option>JavaScript</option></select>
<script>
  const card = document.querySelector('#card');
  card.style.visibility = 'hidden';
  console.log(card.getBoundingClientRect().height > 0);
  card.style.display = 'none';
  console.log(card.getBoundingClientRect().height);
</script>
```

**Expected output** — `true`, then `0`.

### style.setProperty()

```javascript
element.style.setProperty(name, value, priority)
```

Use CSS spelling for the name. The optional priority is `important` or an empty string. Returns `undefined`.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  .active { font-weight: bold; }
  .dark { background: #111; color: #fff; }
  .large { font-size: 1.3rem; }
</style>
<p id="card" class="active" data-course-id="JS01">JavaScript</p>
<a id="link" href="#start">Start</a>
<img id="photo" alt="Course badge" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
<input id="field" type="text" value="123">
<input id="paid" type="checkbox">
<select id="course"><option>HTML</option><option>JavaScript</option></select>
<script>
  const card = document.querySelector('#card');
  card.style.setProperty('background-color', 'gold');
</script>
```

**Expected output** — A gold background appears.

### style.removeProperty()

```javascript
element.style.removeProperty(name)
```

Removes the inline declaration and returns its prior string value.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  .active { font-weight: bold; }
  .dark { background: #111; color: #fff; }
  .large { font-size: 1.3rem; }
</style>
<p id="card" class="active" data-course-id="JS01">JavaScript</p>
<a id="link" href="#start">Start</a>
<img id="photo" alt="Course badge" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
<input id="field" type="text" value="123">
<input id="paid" type="checkbox">
<select id="course"><option>HTML</option><option>JavaScript</option></select>
<script>
  const card = document.querySelector('#card');
  card.style.setProperty('color', 'red');
  console.log(card.style.removeProperty('color'));
</script>
```

**Expected output** — `red`. The card returns to its inherited/default color.

### getComputedStyle()

```javascript
getComputedStyle(element, pseudoElement)
```

Returns a read-only view of resolved styles. An optional argument selects a pseudo-element such as `::before`.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  .active { font-weight: bold; }
  .dark { background: #111; color: #fff; }
  .large { font-size: 1.3rem; }
</style>
<p id="card" class="active" data-course-id="JS01">JavaScript</p>
<a id="link" href="#start">Start</a>
<img id="photo" alt="Course badge" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
<input id="field" type="text" value="123">
<input id="paid" type="checkbox">
<select id="course"><option>HTML</option><option>JavaScript</option></select>
<script>
  const card = document.querySelector('#card');
  console.log(getComputedStyle(card).fontWeight);
</script>
```

**Expected output** — `700` in typical browser styles.

### className

```javascript
element.className = 'class1 class2'
```

On HTML elements this string reads or replaces the full class attribute.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  .active { font-weight: bold; }
  .dark { background: #111; color: #fff; }
  .large { font-size: 1.3rem; }
</style>
<p id="card" class="active" data-course-id="JS01">JavaScript</p>
<a id="link" href="#start">Start</a>
<img id="photo" alt="Course badge" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
<input id="field" type="text" value="123">
<input id="paid" type="checkbox">
<select id="course"><option>HTML</option><option>JavaScript</option></select>
<script>
  const card = document.querySelector('#card');
  card.className = 'dark large';
</script>
```

**Expected output** — The card becomes dark with larger text.

### classList.add()

```javascript
element.classList.add(...tokens)
```

Adds one or more class tokens without duplicating existing ones. Returns `undefined`.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  .active { font-weight: bold; }
  .dark { background: #111; color: #fff; }
  .large { font-size: 1.3rem; }
</style>
<p id="card" class="active" data-course-id="JS01">JavaScript</p>
<a id="link" href="#start">Start</a>
<img id="photo" alt="Course badge" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
<input id="field" type="text" value="123">
<input id="paid" type="checkbox">
<select id="course"><option>HTML</option><option>JavaScript</option></select>
<script>
  const card = document.querySelector('#card');
  card.classList.add('dark', 'large');
</script>
```

**Expected output** — The existing active style remains, with dark and large styles added.

### classList.remove()

```javascript
element.classList.remove(...tokens)
```

Removes the listed tokens. Missing tokens are ignored.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  .active { font-weight: bold; }
  .dark { background: #111; color: #fff; }
  .large { font-size: 1.3rem; }
</style>
<p id="card" class="active" data-course-id="JS01">JavaScript</p>
<a id="link" href="#start">Start</a>
<img id="photo" alt="Course badge" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
<input id="field" type="text" value="123">
<input id="paid" type="checkbox">
<select id="course"><option>HTML</option><option>JavaScript</option></select>
<script>
  const card = document.querySelector('#card');
  card.classList.add('dark');
  card.classList.remove('active', 'dark');
</script>
```

**Expected output** — The card has neither active nor dark styling.

### classList.toggle()

```javascript
element.classList.toggle(token, force)
```

Adds an absent token or removes a present token. Optional `force` sets the desired state. Returns whether the token is present.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  .active { font-weight: bold; }
  .dark { background: #111; color: #fff; }
  .large { font-size: 1.3rem; }
</style>
<p id="card" class="active" data-course-id="JS01">JavaScript</p>
<a id="link" href="#start">Start</a>
<img id="photo" alt="Course badge" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
<input id="field" type="text" value="123">
<input id="paid" type="checkbox">
<select id="course"><option>HTML</option><option>JavaScript</option></select>
<script>
  const card = document.querySelector('#card');
  console.log(card.classList.toggle('dark'));
</script>
```

**Expected output** — `true`. The card turns dark.

### classList.contains()

```javascript
element.classList.contains(token)
```

Returns a boolean for a single class token.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  .active { font-weight: bold; }
  .dark { background: #111; color: #fff; }
  .large { font-size: 1.3rem; }
</style>
<p id="card" class="active" data-course-id="JS01">JavaScript</p>
<a id="link" href="#start">Start</a>
<img id="photo" alt="Course badge" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
<input id="field" type="text" value="123">
<input id="paid" type="checkbox">
<select id="course"><option>HTML</option><option>JavaScript</option></select>
<script>
  const card = document.querySelector('#card');
  console.log(card.classList.contains('active'));
</script>
```

**Expected output** — `true`.

### classList.replace()

```javascript
element.classList.replace(oldToken, newToken)
```

Replaces an existing token and returns `true`. Returns `false` when the old token is absent.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  .active { font-weight: bold; }
  .dark { background: #111; color: #fff; }
  .large { font-size: 1.3rem; }
</style>
<p id="card" class="active" data-course-id="JS01">JavaScript</p>
<a id="link" href="#start">Start</a>
<img id="photo" alt="Course badge" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
<input id="field" type="text" value="123">
<input id="paid" type="checkbox">
<select id="course"><option>HTML</option><option>JavaScript</option></select>
<script>
  const card = document.querySelector('#card');
  console.log(card.classList.replace('active', 'large'));
</script>
```

**Expected output** — `true`. The card uses the large style.



## Real-world example

Use a theme button to toggle a class on `document.body`, and update `aria-pressed` with the returned boolean. Use `panel.hidden = !panel.hidden` for a disclosure button. Assign a trusted `src` and matching `alt` for an image changer. On a menu, remove the `active` class from the previous link and add it to the current link. Use `aria-current="page"` to identify the current page.

### Dark and light mode

Define the colors in CSS, toggle the class on activation, and publish the resulting state through `aria-pressed`.

```html
<!doctype html>
<meta charset="utf-8">
<style>.dark { background: #171d2a; color: #fff; }</style>
<button type="button" aria-pressed="false">Dark mode</button>
<p>Course notes</p>
<script>
  const button = document.querySelector('button');
  button.addEventListener('click', () => {
    const dark = document.body.classList.toggle('dark');
    button.setAttribute('aria-pressed', String(dark));
  });
</script>
```

**Expected output** — The page switches between its default appearance and the dark colors.

### Show and hide content

Give the button an explicit relationship to the content. Toggle `hidden` and update the expanded state together.

```html
<!doctype html>
<meta charset="utf-8">
<button type="button" aria-controls="info" aria-expanded="false">Class time</button>
<p id="info" hidden>Monday at 9 AM</p>
<script>
  const toggle = document.querySelector('button');
  const info = document.querySelector('#info');
  toggle.addEventListener('click', () => {
    info.hidden = !info.hidden;
    toggle.setAttribute('aria-expanded', String(!info.hidden));
  });
</script>
```

**Expected output** — Activate the button twice to show and then hide the class time.

### Active menu highlighting

In a set of in-page lesson links, use a class for the visual marker and `aria-current="location"` to identify the active target.

```html
<!doctype html>
<meta charset="utf-8">
<style>.active { font-weight: bold; border-bottom: 2px solid; }</style>
<nav aria-label="Lessons"><a class="active" aria-current="location" href="#html">HTML</a> <a href="#dom">DOM</a></nav>
<h2 id="html">HTML lesson</h2><h2 id="dom">DOM lesson</h2>
<script>
  const lessons = document.querySelectorAll('nav a');
  for (const link of lessons) {
    link.addEventListener('click', () => {
      for (const lesson of lessons) {
        const active = lesson === link;
        lesson.classList.toggle('active', active);
        if (active) lesson.setAttribute('aria-current', 'location');
        else lesson.removeAttribute('aria-current');
      }
    });
  }
</script>
```

**Expected output** — Click DOM to highlight its link and navigate to the DOM heading.

## Step-by-step walkthrough

### Trace the dark mode toggle

1. Define the dark colors within the `.dark` CSS rule.
2. In the button’s listener, toggle that class on the page body.
3. Read the boolean returned by `toggle()`.
4. Use that boolean to update `aria-pressed` so the control exposes its current state.

## Common mistakes

Passing a space-separated string to `classList.add()`, assuming `style` contains stylesheet rules, or setting `disabled="false"` to enable a control.

## Best practices

Use classes for reusable visual states and inline declarations for values calculated at runtime. Keep toggles synchronized with accessibility attributes.

## Student practical tasks

Build a dark/light toggle and a show/hide panel. Add an image changer with meaningful alternative text. Highlight one active menu link at a time.

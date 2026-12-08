---
title: "DOM Traversal"
description: "Navigate across an existing tree using parent, child, and sibling relationships."
sidebar:
  order: 5
---

## Introduction

Navigate across an existing tree using parent, child, and sibling relationships.

## Definition

Traversal uses an existing node as a starting point to locate a related node.

## Why is it required?

An interface often starts with a clicked button and needs to locate the surrounding row, card, or group.

## How does it work?

Choose node-based properties when whitespace and comments matter. Choose element-based properties when working with tags. The indentation and line breaks between tags normally become text nodes. Traversal stays within the underlying relationships, and `closest()` can climb through several levels.

## Visual diagram

```text
ul#list (parent)
├── #text
├── li (HTML)        ← previous element sibling
├── #text
├── #comment
├── #text
├── li.current      ← starting element
│   └── strong      ← child, also a descendant of ul
│       └── #text
├── #text
├── li (CSS)         ← next element sibling
└── #text
```

## Syntax, parameters, return values, and examples

:::tip
Save each HTML block in a fresh `example.html` file and open it in a browser. Open the developer console for examples that use `console.log()`.
:::

### parentNode

```javascript
place.parentNode
```

Returns the parent node, which can be a document or fragment.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list">
  <li>HTML</li>
  <!-- Course selection -->
  <li class="current"><strong>JavaScript</strong></li>
  <li>CSS</li>
</ul>
<script>
  const list = document.querySelector('#list');
  const item = list.querySelector('.current');
  console.log(document.documentElement.parentNode.nodeName);
</script>
```

**Expected output** — `#document`.

### parentElement

```javascript
place.parentElement
```

Returns the parent if it is an element, otherwise `null`.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list">
  <li>HTML</li>
  <!-- Course selection -->
  <li class="current"><strong>JavaScript</strong></li>
  <li>CSS</li>
</ul>
<script>
  const list = document.querySelector('#list');
  const item = list.querySelector('.current');
  console.log(item.parentElement.id, document.documentElement.parentElement);
</script>
```

**Expected output** — `list null`.

### children

```javascript
element.children
```

Returns a live `HTMLCollection` of direct element children.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list">
  <li>HTML</li>
  <!-- Course selection -->
  <li class="current"><strong>JavaScript</strong></li>
  <li>CSS</li>
</ul>
<script>
  const list = document.querySelector('#list');
  const item = list.querySelector('.current');
  console.log(list.children.length);
</script>
```

**Expected output** — `3`.

### childNodes

```javascript
node.childNodes
```

Returns a live `NodeList` of all direct child nodes.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list">
  <li>HTML</li>
  <!-- Course selection -->
  <li class="current"><strong>JavaScript</strong></li>
  <li>CSS</li>
</ul>
<script>
  const list = document.querySelector('#list');
  const item = list.querySelector('.current');
  console.log(Array.from(list.childNodes, node => node.nodeName));
</script>
```

**Expected output** — The array includes `LI`, `#text`, and `#comment`.

### firstChild

```javascript
node.firstChild
```

Returns the first direct child node or `null`.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list">
  <li>HTML</li>
  <!-- Course selection -->
  <li class="current"><strong>JavaScript</strong></li>
  <li>CSS</li>
</ul>
<script>
  const list = document.querySelector('#list');
  const item = list.querySelector('.current');
  console.log(list.firstChild.nodeName);
</script>
```

**Expected output** — `#text`.

### firstElementChild

```javascript
element.firstElementChild
```

Skips text and comments. Returns an element or `null`.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list">
  <li>HTML</li>
  <!-- Course selection -->
  <li class="current"><strong>JavaScript</strong></li>
  <li>CSS</li>
</ul>
<script>
  const list = document.querySelector('#list');
  const item = list.querySelector('.current');
  console.log(list.firstElementChild.textContent);
</script>
```

**Expected output** — `HTML`.

### lastChild

```javascript
node.lastChild
```

Returns the last child node or `null`.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list">
  <li>HTML</li>
  <!-- Course selection -->
  <li class="current"><strong>JavaScript</strong></li>
  <li>CSS</li>
</ul>
<script>
  const list = document.querySelector('#list');
  const item = list.querySelector('.current');
  console.log(list.lastChild.nodeName);
</script>
```

**Expected output** — `#text`.

### lastElementChild

```javascript
element.lastElementChild
```

Returns the last child element or `null`.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list">
  <li>HTML</li>
  <!-- Course selection -->
  <li class="current"><strong>JavaScript</strong></li>
  <li>CSS</li>
</ul>
<script>
  const list = document.querySelector('#list');
  const item = list.querySelector('.current');
  console.log(list.lastElementChild.textContent);
</script>
```

**Expected output** — `CSS`.

### childElementCount

```javascript
element.childElementCount
```

Returns the number of direct child elements.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list">
  <li>HTML</li>
  <!-- Course selection -->
  <li class="current"><strong>JavaScript</strong></li>
  <li>CSS</li>
</ul>
<script>
  const list = document.querySelector('#list');
  const item = list.querySelector('.current');
  console.log(list.childElementCount);
</script>
```

**Expected output** — `3`.

### hasChildNodes()

```javascript
node.hasChildNodes()
```

Returns whether any child node exists, including whitespace.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list">
  <li>HTML</li>
  <!-- Course selection -->
  <li class="current"><strong>JavaScript</strong></li>
  <li>CSS</li>
</ul>
<script>
  const list = document.querySelector('#list');
  const item = list.querySelector('.current');
  console.log(list.hasChildNodes());
</script>
```

**Expected output** — `true`.

### nextSibling

```javascript
node.nextSibling
```

Returns the next node with the same parent or `null`.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list">
  <li>HTML</li>
  <!-- Course selection -->
  <li class="current"><strong>JavaScript</strong></li>
  <li>CSS</li>
</ul>
<script>
  const list = document.querySelector('#list');
  const item = list.querySelector('.current');
  console.log(item.nextSibling.nodeName);
</script>
```

**Expected output** — `#text`.

### nextElementSibling

```javascript
element.nextElementSibling
```

Returns the next sibling element or `null`.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list">
  <li>HTML</li>
  <!-- Course selection -->
  <li class="current"><strong>JavaScript</strong></li>
  <li>CSS</li>
</ul>
<script>
  const list = document.querySelector('#list');
  const item = list.querySelector('.current');
  console.log(item.nextElementSibling.textContent);
</script>
```

**Expected output** — `CSS`.

### previousSibling

```javascript
node.previousSibling
```

Returns the preceding node with the same parent or `null`.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list">
  <li>HTML</li>
  <!-- Course selection -->
  <li class="current"><strong>JavaScript</strong></li>
  <li>CSS</li>
</ul>
<script>
  const list = document.querySelector('#list');
  const item = list.querySelector('.current');
  console.log(item.previousSibling.nodeName);
</script>
```

**Expected output** — `#text`.

### previousElementSibling

```javascript
element.previousElementSibling
```

Returns the preceding sibling element or `null`.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list">
  <li>HTML</li>
  <!-- Course selection -->
  <li class="current"><strong>JavaScript</strong></li>
  <li>CSS</li>
</ul>
<script>
  const list = document.querySelector('#list');
  const item = list.querySelector('.current');
  console.log(item.previousElementSibling.textContent);
</script>
```

**Expected output** — `HTML`.

### closest()

```javascript
element.closest(selector)
```

Tests the element itself, then each ancestor. Returns the first match or `null`.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list">
  <li>HTML</li>
  <!-- Course selection -->
  <li class="current"><strong>JavaScript</strong></li>
  <li>CSS</li>
</ul>
<script>
  const list = document.querySelector('#list');
  const item = list.querySelector('.current');
  console.log(item.querySelector('strong').closest('ul').id);
</script>
```

**Expected output** — `list`.

### matches()

```javascript
element.matches(selector)
```

Returns a boolean for the element itself.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list">
  <li>HTML</li>
  <!-- Course selection -->
  <li class="current"><strong>JavaScript</strong></li>
  <li>CSS</li>
</ul>
<script>
  const list = document.querySelector('#list');
  const item = list.querySelector('.current');
  console.log(item.matches('li.current'));
</script>
```

**Expected output** — `true`.

### contains()

```javascript
node.contains(otherNode)
```

Returns `true` for the node itself and for its descendants.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list">
  <li>HTML</li>
  <!-- Course selection -->
  <li class="current"><strong>JavaScript</strong></li>
  <li>CSS</li>
</ul>
<script>
  const list = document.querySelector('#list');
  const item = list.querySelector('.current');
  console.log(list.contains(item.querySelector('strong')), list.contains(list));
</script>
```

**Expected output** — `true true`.



## Real-world example

When a user activates a button inside a course card, use `button.closest('article')` to locate that exact card. Use `card.querySelector('h2')` to read its title.

## Step-by-step walkthrough

### Follow the current course through the tree

1. Select the current `li` using `.current`.
2. Read `parentElement` to reach the list and `children` to see its three item elements.
3. Check `previousElementSibling` and `nextElementSibling` to find the adjacent courses.
4. Compare the result of `nextSibling` to see the whitespace node between items.

## Common mistakes

Assuming `nextSibling` always finds a tag or calling a property on a `null` traversal result. Check collection length before taking an indexed child.

## Best practices

Prefer element-based traversal when your interface deals with element tags. Use a selector such as `.course-card` when wrapper elements might change.

## Student practical tasks

Draw the list's full tree including whitespace. Add a fourth course and log the element before and after the current selection.

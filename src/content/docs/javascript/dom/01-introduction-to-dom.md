---
title: "Introduction to the DOM"
description: "Learn how the browser represents an HTML page and how JavaScript can work with that representation."
sidebar:
  order: 1
---

## Introduction

Learn how the browser represents an HTML page and how JavaScript can work with that representation.

## Definition

The Document Object Model (DOM) is the browser API that represents a document as a tree of objects called nodes. An element node represents an HTML tag and its content can include other nodes.

## Why is it required?

A live tree lets a program read page content, update the interface, and respond to students’ actions without loading a new page.

## How does it work?

The browser parses HTML and creates nodes. It can repair malformed markup and insert implied elements such as `tbody`. JavaScript can then modify the live DOM. Changing a heading?s text updates its displayed content. Adding a class through JavaScript lets the browser apply the matching CSS rules. A click listener connects the user?s action to either change. View Source shows the original markup, while the Elements or Inspector panel shows the current tree.

`window` represents the browser tab's page context. `window.document` and `document` refer to the same page document. The DOM deals with the document. Browser Object Model (BOM) is a teaching term for browser features around it, including `location`, `history`, and `navigator`.

A parent directly owns a child. Siblings share a parent. An ancestor is any parent above a node, and a descendant is any node below it. The document is the tree root and `<html>` is its root element. Each element is a node. Text, comments, the document, and the doctype are also nodes. Attributes are represented by `Attr` nodes associated with elements and do not appear in `childNodes`.

## Visual diagram

```text
Document
├── DocumentType html
└── html (lang attribute is attached here)
    ├── head
    │   └── title
    │       └── #text "DOM Lab"
    └── body
        └── main
            ├── h1
            │   └── #text "Welcome"
            ├── #comment " Example "
            └── p
                └── #text "Learn the DOM"

Formatting whitespace and the example script are omitted.
```

## Syntax, parameters, return values, and examples

:::tip
Save each HTML block in a fresh `example.html` file and open it in a browser. Open the developer console for examples that use `console.log()`.
:::

### document and window

```javascript
window.document
```

The property returns the current `Document`. Compare the two references, then inspect the document and doctype node types.

```html
<!doctype html>
<html lang="en">
<head><title>DOM Lab</title></head>
<body><main><h1>Welcome</h1><!-- Example --><p>Learn the DOM</p></main>
<script>
  console.log(window.document === document);
  console.log(document.nodeType, document.doctype.nodeType);
</script>
```

**Expected output** — `true`, followed by `9 10`.

### document.documentElement

```javascript
document.documentElement
```

This returns the `<html>` element for an HTML page.

```html
<!doctype html>
<html lang="en">
<head><title>DOM Lab</title></head>
<body><main><h1>Welcome</h1><!-- Example --><p>Learn the DOM</p></main>
<script>
  console.log(document.documentElement.tagName);
</script>
```

**Expected output** — `HTML`.

### document.head

```javascript
document.head
```

Read the head element, then read the tag of its first element child.

```html
<!doctype html>
<html lang="en">
<head><title>DOM Lab</title></head>
<body><main><h1>Welcome</h1><!-- Example --><p>Learn the DOM</p></main>
<script>
  console.log(document.head.firstElementChild.tagName);
</script>
```

**Expected output** — `TITLE`.

### document.body

```javascript
document.body
```

Read the body and select its first direct element child.

```html
<!doctype html>
<html lang="en">
<head><title>DOM Lab</title></head>
<body><main><h1>Welcome</h1><!-- Example --><p>Learn the DOM</p></main>
<script>
  console.log(document.body.firstElementChild.tagName);
</script>
```

**Expected output** — `MAIN`.

### document.title

```javascript
document.title = 'New title'
```

Read or assign the title as a string. Assignment updates the tab title.

```html
<!doctype html>
<html lang="en">
<head><title>DOM Lab</title></head>
<body><main><h1>Welcome</h1><!-- Example --><p>Learn the DOM</p></main>
<script>
  document.title = 'AppXwinD DOM Lab';
  console.log(document.title);
</script>
```

**Expected output** — The tab title becomes `AppXwinD DOM Lab`.

### Node types

```javascript
node.nodeType
```

Read the numeric type. Element is 1, attribute 2, text 3, comment 8, document 9, and doctype 10.

```html
<!doctype html>
<html lang="en">
<head><title>DOM Lab</title></head>
<body><main><h1>Welcome</h1><!-- Example --><p>Learn the DOM</p></main>
<script>
  const main = document.querySelector('main');
  const heading = main.firstElementChild;
  const language = document.documentElement.getAttributeNode('lang');
  console.log(heading.nodeType, language.nodeType, heading.firstChild.nodeType, heading.nextSibling.nodeType);
</script>
```

**Expected output** — `1 2 3 8`.



## Real-world example

Open the developer tools and select the heading in the Elements panel. Edit its text by double-clicking it. The page updates immediately. Reload to restore the file. Compare the live tree with View Source.

## Step-by-step walkthrough

### Trace the sample page

1. Read the doctype and the root `<html>` tag in the example.
2. Expand the `<head>` and `<body>` branches in the Elements panel.
3. Select `<h1>` and read its first child with `$0.firstChild` in the console, where `$0` represents the currently inspected element in common developer tools.
4. Compare that text node with the heading element that contains it.

## Common mistakes

Expecting source markup to update after JavaScript runs or assuming every child node is an element.

## Best practices

Use the Elements panel to check structure and the Console to inspect values. When explaining a relationship, name both nodes.

## Student practical tasks

Draw a tree for an HTML page with a list and label its parent, siblings, and text nodes. Inspect a table and see where the browser places its rows.

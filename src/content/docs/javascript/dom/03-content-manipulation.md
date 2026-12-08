---
title: "DOM Content Manipulation"
description: "Read and change headings, paragraphs, button labels, and form fields."
sidebar:
  order: 3
---

## Introduction

Read and change headings, paragraphs, button labels, and form fields.

## Definition

Content manipulation changes the text, markup, or current value associated with a node.

## Why is it required?

Interfaces need to display feedback, data, and user choices immediately.

## How does it work?

Select the element first, then choose a property based on whether you need text, markup, or a form value. Assigning text or markup replaces the corresponding children. Assigning a form field’s `value` changes its current control state.

## Syntax, parameters, return values, and examples

:::tip
Save each HTML block in a fresh `example.html` file and open it in a browser. Open the developer console for examples that use `console.log()`.
:::

### innerHTML

```javascript
element.innerHTML = trustedMarkup
```

Read serialized child markup or assign a trusted HTML string to replace the children. Read it first, then insert author-written formatting.

```html
<!doctype html>
<meta charset="utf-8">
<h1 id="heading">Welcome</h1>
<p id="message">Course <strong>open</strong><span hidden> (draft)</span></p>
<button id="action">Join</button>
<input id="name" value="Mira">
<script>
  const message = document.querySelector('#message');
  console.log(message.innerHTML);
  message.innerHTML = 'Course <strong>full</strong>';
</script>
```

**Expected output** — The console shows the original markup. The paragraph shows `Course full` with **full** bold.

### innerText

```javascript
element.innerText
```

Read text as rendered, accounting for visibility and line breaks. Setting the property replaces the children with text and represents line breaks as line breaks in the page.

```html
<!doctype html>
<meta charset="utf-8">
<h1 id="heading">Welcome</h1>
<p id="message">Course <strong>open</strong><span hidden> (draft)</span></p>
<button id="action">Join</button>
<input id="name" value="Mira">
<script>
  const message = document.querySelector('#message');
  console.log(message.innerText);
  message.innerText = 'New schedule';
</script>
```

**Expected output** — The console shows `Course open`. The paragraph becomes `New schedule`.

### textContent

```javascript
node.textContent = text
```

Read descendant text including hidden text. On an element, assigning a string replaces its children with plain text.

```html
<!doctype html>
<meta charset="utf-8">
<h1 id="heading">Welcome</h1>
<p id="message">Course <strong>open</strong><span hidden> (draft)</span></p>
<button id="action">Join</button>
<input id="name" value="Mira">
<script>
  const message = document.querySelector('#message');
  console.log(message.textContent);
  message.textContent = '<b>Course moved</b>';
</script>
```

**Expected output** — The console includes `(draft)`. The paragraph displays the angle brackets literally.

### outerHTML

```javascript
element.outerHTML = trustedMarkup
```

Read the element and its descendants as markup. Assigning replaces the whole element in its parent. The original variable still points to the old node.

```html
<!doctype html>
<meta charset="utf-8">
<h1 id="heading">Welcome</h1>
<p id="message">Course <strong>open</strong><span hidden> (draft)</span></p>
<button id="action">Join</button>
<input id="name" value="Mira">
<script>
  const heading = document.querySelector('#heading');
  console.log(heading.outerHTML);
  heading.outerHTML = '<h2 id="heading">Today’s lesson</h2>';
  console.log(document.querySelector('#heading').tagName);
</script>
```

**Expected output** — The heading becomes an `H2`.

### value

```javascript
input.value = 'New value'
```

Read or set the current value as a string. Even a number input has a string `value`.

```html
<!doctype html>
<meta charset="utf-8">
<h1 id="heading">Welcome</h1>
<p id="message">Course <strong>open</strong><span hidden> (draft)</span></p>
<button id="action">Join</button>
<input id="name" value="Mira">
<script>
  const input = document.querySelector('#name');
  console.log(input.value);
  input.value = 'Asha';
</script>
```

**Expected output** — The console shows `Mira` and the field displays `Asha`.

### Text updates

```javascript
element.textContent = message
```

Update the heading and button labels using plain text. The same pattern works for paragraphs.

```html
<!doctype html>
<meta charset="utf-8">
<h1 id="heading">Welcome</h1>
<p id="message">Course <strong>open</strong><span hidden> (draft)</span></p>
<button id="action">Join</button>
<input id="name" value="Mira">
<script>
  document.querySelector('#heading').textContent = 'Course enrollment';
  document.querySelector('#action').textContent = 'Apply now';
</script>
```

**Expected output** — The new heading and action label appear.

| Property | Reads | Assignment |
| --- | --- | --- |
| innerHTML | Child markup | Parses markup and replaces children |
| innerText | Rendered text | Replaces children with displayed text |
| textContent | Descendant text including hidden text | Inserts plain text |
| outerHTML | Element and child markup | Replaces the element in the tree |
| value | Current field value | Updates the current field value |

:::danger
Treat text from forms, URLs, storage, and external services as untrusted. HTML insertion can introduce cross-site scripting through executable markup such as event-handler attributes.
:::

## Real-world example

Show the name typed by a student with `message.textContent = input.value`. To emphasize part of the message, create a `strong` element, set its `textContent`, and append it.

## Step-by-step walkthrough

### Choose a safe output property

1. Get the field’s current string through `.value`.
2. Keep that value in a JavaScript variable while forming your greeting.
3. Select the paragraph and assign the greeting to `.textContent`.
4. Type `Hello <student>` and confirm that the angle brackets appear as text.

## Common mistakes

Using `innerHTML` for user-entered content allows the browser to interpret that content as markup. Replacing the children also removes the old children from the page, including their attached behavior.

## Best practices

Use `textContent` for user input. Use `.value` for the current value of fields. Build formatted output with elements when it combines trusted structure with user data.

## Student practical tasks

Add an input and a greeting button. Display `Hello, <name>` safely. Verify that typing angle brackets displays them as text.

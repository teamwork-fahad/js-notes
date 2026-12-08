---
title: "DOM Element Manipulation"
description: "Create, insert, remove, replace, copy, and move nodes."
sidebar:
  order: 6
---

## Introduction

Create, insert, remove, replace, copy, and move nodes.

## Definition

Element manipulation changes which nodes exist and where they sit in the tree.

## Why is it required?

Applications use it for changing data such as product cards, table rows, and notifications.

## How does it work?

Create an element in memory, configure it, then insert it. A node has one parent at a time. Inserting an existing node moves it. Cloning creates an independent node. Listeners registered with `addEventListener()` are not copied by cloning.

## Visual diagram

```text
beforebegin
<ul>
  afterbegin
  ... existing children ...
  beforeend
</ul>
afterend
```

## Syntax, parameters, return values, and examples

:::tip
Save each HTML block in a fresh `example.html` file and open it in a browser. Open the developer console for examples that use `console.log()`.
:::

### createElement()

```javascript
document.createElement(tagName, options)
```

Pass a tag name such as `li`. It returns a detached element. The optional options argument supports customized built-in elements where available.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list"><li>HTML</li><li>CSS</li></ul>
<div id="destination"></div>
<script>
  const list = document.querySelector('#list');
  const li = document.createElement('li');
  li.textContent = 'JavaScript';
  li.classList.add('course');
  li.dataset.level = 'beginner';
  console.log(li.isConnected, li.textContent);
</script>
```

**Expected output** — `false JavaScript`.

### createTextNode()

```javascript
document.createTextNode(text)
```

Returns a detached text node. Append it to display literal text beside other nodes.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list"><li>HTML</li><li>CSS</li></ul>
<div id="destination"></div>
<script>
  const list = document.querySelector('#list');
  const li = document.createElement('li');
  li.append(document.createTextNode('<JavaScript>'));
  list.append(li);
</script>
```

**Expected output** — A new item shows `<JavaScript>` as text.

### Nested elements

```javascript
parent.append(child)
```

Create the outer element, create and populate its child, then insert the finished subtree.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list"><li>HTML</li><li>CSS</li></ul>
<div id="destination"></div>
<script>
  const list = document.querySelector('#list');
  const li = document.createElement('li');
  const strong = document.createElement('strong');
  strong.textContent = 'JavaScript';
  li.append(strong);
  list.append(li);
</script>
```

**Expected output** — A bold JavaScript item appears.

### appendChild()

```javascript
parent.appendChild(node)
```

Appends one node and returns that node.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list"><li>HTML</li><li>CSS</li></ul>
<div id="destination"></div>
<script>
  const list = document.querySelector('#list');
  const li = document.createElement('li');
  li.textContent = 'JavaScript';
  console.log(list.appendChild(li) === li);
</script>
```

**Expected output** — JavaScript appears last. The log is `true`.

### append()

```javascript
parent.append(...nodesOrStrings)
```

Adds at the end. Strings become text nodes. Returns `undefined`.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list"><li>HTML</li><li>CSS</li></ul>
<div id="destination"></div>
<script>
  const list = document.querySelector('#list');
  const li = document.createElement('li');
  li.append('Java', 'Script');
  list.append(li);
</script>
```

**Expected output** — JavaScript appears last.

### prepend()

```javascript
parent.prepend(...nodesOrStrings)
```

Adds at the beginning and returns `undefined`.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list"><li>HTML</li><li>CSS</li></ul>
<div id="destination"></div>
<script>
  const list = document.querySelector('#list');
  const li = document.createElement('li');
  li.textContent = 'JavaScript';
  list.prepend(li);
</script>
```

**Expected output** — JavaScript appears first.

### before()

```javascript
element.before(...nodesOrStrings)
```

Inserts siblings before the reference element. Returns `undefined`.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list"><li>HTML</li><li>CSS</li></ul>
<div id="destination"></div>
<script>
  const list = document.querySelector('#list');
  const li = document.createElement('li');
  li.textContent = 'JavaScript';
  list.lastElementChild.before(li);
</script>
```

**Expected output** — The order is HTML, JavaScript, CSS.

### after()

```javascript
element.after(...nodesOrStrings)
```

Inserts siblings after the reference element. Returns `undefined`.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list"><li>HTML</li><li>CSS</li></ul>
<div id="destination"></div>
<script>
  const list = document.querySelector('#list');
  const li = document.createElement('li');
  li.textContent = 'JavaScript';
  list.firstElementChild.after(li);
</script>
```

**Expected output** — The order is HTML, JavaScript, CSS.

### insertBefore()

```javascript
parent.insertBefore(newNode, referenceNode)
```

The reference must be a direct child. Pass `null` explicitly to append. Returns the inserted node.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list"><li>HTML</li><li>CSS</li></ul>
<div id="destination"></div>
<script>
  const list = document.querySelector('#list');
  const li = document.createElement('li');
  li.textContent = 'JavaScript';
  list.insertBefore(li, list.firstElementChild);
</script>
```

**Expected output** — JavaScript appears first.

### insertAdjacentHTML()

```javascript
element.insertAdjacentHTML(position, trustedMarkup)
```

Parses author-written markup at a position and returns `undefined`.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list"><li>HTML</li><li>CSS</li></ul>
<div id="destination"></div>
<script>
  const list = document.querySelector('#list');
  list.insertAdjacentHTML('afterbegin', '<li>JavaScript</li>');
</script>
```

**Expected output** — JavaScript appears first.

### insertAdjacentElement()

```javascript
element.insertAdjacentElement(position, newElement)
```

Inserts and returns the element when successful. An outside position needs a parent element.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list"><li>HTML</li><li>CSS</li></ul>
<div id="destination"></div>
<script>
  const list = document.querySelector('#list');
  const heading = document.createElement('h2');
  heading.textContent = 'Courses';
  list.insertAdjacentElement('beforebegin', heading);
</script>
```

**Expected output** — Courses appears above the list.

### insertAdjacentText()

```javascript
element.insertAdjacentText(position, text)
```

Inserts plain text and returns `undefined`. Here the reference is the final list item.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list"><li>HTML</li><li>CSS</li></ul>
<div id="destination"></div>
<script>
  const list = document.querySelector('#list');
  list.lastElementChild.insertAdjacentText('beforeend', ' basics');
</script>
```

**Expected output** — The final item reads CSS basics.

### remove()

```javascript
element.remove()
```

Detaches the element. Returns `undefined`. Calling it on a detached element is harmless.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list"><li>HTML</li><li>CSS</li></ul>
<div id="destination"></div>
<script>
  const list = document.querySelector('#list');
  list.firstElementChild.remove();
</script>
```

**Expected output** — Only CSS remains.

### removeChild()

```javascript
parent.removeChild(child)
```

Removes and returns a direct child. It throws if the node is not a child of that parent.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list"><li>HTML</li><li>CSS</li></ul>
<div id="destination"></div>
<script>
  const list = document.querySelector('#list');
  console.log(list.removeChild(list.firstElementChild).textContent);
</script>
```

**Expected output** — `HTML`. Only CSS remains.

### Clear all content

```javascript
element.textContent = ''
```

Assigning empty text clears children including comments and text nodes.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list"><li>HTML</li><li>CSS</li></ul>
<div id="destination"></div>
<script>
  const list = document.querySelector('#list');
  list.textContent = '';
  console.log(list.childNodes.length);
</script>
```

**Expected output** — `0`.

### replaceChild()

```javascript
parent.replaceChild(newNode, oldChild)
```

Replaces and returns the old direct child. Read the argument order carefully.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list"><li>HTML</li><li>CSS</li></ul>
<div id="destination"></div>
<script>
  const list = document.querySelector('#list');
  const li = document.createElement('li');
  li.textContent = 'JavaScript';
  console.log(list.replaceChild(li, list.firstElementChild).textContent);
</script>
```

**Expected output** — The log shows HTML. The list shows JavaScript and CSS.

### replaceWith()

```javascript
element.replaceWith(...nodesOrStrings)
```

Replaces the target with the given nodes or text. Returns `undefined`.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list"><li>HTML</li><li>CSS</li></ul>
<div id="destination"></div>
<script>
  const list = document.querySelector('#list');
  const li = document.createElement('li');
  li.textContent = 'JavaScript';
  list.lastElementChild.replaceWith(li);
</script>
```

**Expected output** — The list shows HTML and JavaScript.

### replaceChildren()

```javascript
parent.replaceChildren(...nodesOrStrings)
```

Replaces all children. Pass no arguments to clear the parent. Returns `undefined`.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list"><li>HTML</li><li>CSS</li></ul>
<div id="destination"></div>
<script>
  const list = document.querySelector('#list');
  const li = document.createElement('li');
  li.textContent = 'JavaScript';
  list.replaceChildren(li);
</script>
```

**Expected output** — Only JavaScript remains.

### cloneNode()

```javascript
node.cloneNode(deep = false)
```

Returns a detached copy. A shallow clone copies the element and attributes. A deep clone also copies descendant nodes.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list"><li>HTML</li><li>CSS</li></ul>
<div id="destination"></div>
<script>
  const list = document.querySelector('#list');
  const shallow = list.cloneNode();
  const deep = list.cloneNode(true);
  console.log(shallow.children.length, deep.children.length);
</script>
```

**Expected output** — `0 2`.

### Moving nodes

```javascript
destination.append(existingNode)
```

Pass an existing node to a new parent. The same object moves and keeps its listeners.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list"><li>HTML</li><li>CSS</li></ul>
<div id="destination"></div>
<script>
  const list = document.querySelector('#list');
  const course = list.firstElementChild;
  list.append(course);
  console.log(list.lastElementChild === course);
</script>
```

**Expected output** — CSS moves before HTML. The log is `true`.

### Generate a student list

```javascript
for (const name of names) { /* append a row */ }
```

Read each string, create its list item, and append that item.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list"><li>HTML</li><li>CSS</li></ul>
<div id="destination"></div>
<script>
  const list = document.querySelector('#list');
  for (const name of ['Mira', 'Dev', 'Asha']) {
    const item = document.createElement('li');
    item.textContent = name;
    list.append(item);
  }
</script>
```

**Expected output** — Three student names appear after the courses.

### Add and remove table rows

```javascript
tbody.insertRow(); row.insertCell();
```

Insert a row and fill each cell using plain text. `insertRow()` and `insertCell()` append by default and return the new elements.

```html
<!doctype html>
<meta charset="utf-8">
<table><thead><tr><th>Name</th><th>Action</th></tr></thead><tbody></tbody></table><ul id="list"><li>HTML</li><li>CSS</li></ul>
<div id="destination"></div>
<script>
  const list = document.querySelector('#list');
  const tableBody = document.querySelector('tbody');
  const row = tableBody.insertRow();
  row.insertCell().textContent = 'Mira';
  const cell = row.insertCell();
  const button = document.createElement('button');
  button.textContent = 'Remove';
  button.addEventListener('click', () => row.remove());
  cell.append(button);
</script>
```

**Expected output** — Mira appears in a row with a working Remove button.

### Generate product cards

```javascript
products.forEach(renderProduct)
```

Build one article per product, including a title and formatted price.

```html
<!doctype html>
<meta charset="utf-8">
<ul id="list"><li>HTML</li><li>CSS</li></ul>
<div id="destination"></div>
<script>
  const list = document.querySelector('#list');
  const destination = document.querySelector('#destination');
  for (const product of [{ name: 'Notebook', price: 50 }, { name: 'Pen', price: 15 }]) {
    const article = document.createElement('article');
    const title = document.createElement('h2');
    title.textContent = product.name;
    const price = document.createElement('p');
    price.textContent = '₹' + product.price;
    article.append(title, price);
    destination.append(article);
  }
</script>
```

**Expected output** — Two cards appear with their corresponding prices.



## Real-world example

Render course inventory with one row per product. Use a table header for the labels, append each row to `tbody`, and place a Remove button in the final cell.

## Step-by-step walkthrough

### Build a list item before insertion

1. Create a detached `li` with `document.createElement('li')`.
2. Assign its text and optional class while it is detached.
3. Append it to the existing `ul` and check `li.isConnected`.
4. Append the same `li` again and observe that it moves. Use `li.cloneNode(true)` if you need a second item.

## Common mistakes

Cloning an element with an ID and inserting it without assigning a unique ID. Mixing up the order of the new and old nodes in `replaceChild()`.

## Best practices

Use text nodes for data, build nested structures before insertion, and prefer the CSS class defined for the new element’s role.

## Student practical tasks

Build a student list with an Add button, then add per-row Remove buttons. Build a table from an array and a product card from each object.

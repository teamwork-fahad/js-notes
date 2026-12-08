---
title: "DOM Selectors"
description: "Find elements by ID, class, tag, name, or a CSS selector."
sidebar:
  order: 2
---

## Introduction

Find elements by ID, class, tag, name, or a CSS selector.

## Definition

A selector locates one element or a collection of matching nodes.

## Why is it required?

You need a reference before you can read a field, update a heading, or attach a listener.

## How does it work?

Run the script after the markup exists. Search from `document` for a whole-page query or call `querySelector()` or `querySelectorAll()` on a specific container to limit the search.

## Syntax, parameters, return values, and examples

:::tip
Save each HTML block in a fresh `example.html` file and open it in a browser. Open the developer console for examples that use `console.log()`.
:::

### getElementById()

```javascript
document.getElementById(id)
```

Pass the ID without `#`. Read the matching element or receive `null`.

```html
<!doctype html>
<meta charset="utf-8">
<section id="courses"><p class="course">JavaScript</p><p class="course">HTML</p></section>
<input name="student" value="Mira">
<script>
  console.log(document.getElementById('courses').tagName);
</script>
```

**Expected output** — `SECTION`.

### getElementsByClassName()

```javascript
document.getElementsByClassName(names)
```

Pass class names without dots. Space-separated names must all match. Returns a live `HTMLCollection`.

```html
<!doctype html>
<meta charset="utf-8">
<section id="courses"><p class="course">JavaScript</p><p class="course">HTML</p></section>
<input name="student" value="Mira">
<script>
  console.log(document.getElementsByClassName('course').length);
</script>
```

**Expected output** — `2`.

### getElementsByTagName()

```javascript
document.getElementsByTagName(tagName)
```

Pass a tag name or `*`. Returns a live `HTMLCollection`.

```html
<!doctype html>
<meta charset="utf-8">
<section id="courses"><p class="course">JavaScript</p><p class="course">HTML</p></section>
<input name="student" value="Mira">
<script>
  console.log(document.getElementsByTagName('p')[0].textContent);
</script>
```

**Expected output** — `JavaScript`.

### getElementsByName()

```javascript
document.getElementsByName(name)
```

Matches the `name` attribute and returns a live `NodeList`.

```html
<!doctype html>
<meta charset="utf-8">
<section id="courses"><p class="course">JavaScript</p><p class="course">HTML</p></section>
<input name="student" value="Mira">
<script>
  console.log(document.getElementsByName('student')[0].value);
</script>
```

**Expected output** — `Mira`.

### querySelector()

```javascript
root.querySelector(cssSelector)
```

Pass a CSS selector. Returns the first match or `null`. Here `>` requires a direct child.

```html
<!doctype html>
<meta charset="utf-8">
<section id="courses"><p class="course">JavaScript</p><p class="course">HTML</p></section>
<input name="student" value="Mira">
<script>
  console.log(document.querySelector('#courses > p.course').textContent);
</script>
```

**Expected output** — `JavaScript`.

### querySelectorAll()

```javascript
root.querySelectorAll(cssSelector)
```

Returns a static `NodeList`. A comma forms a selector list. Invalid CSS selector strings throw a `SyntaxError` in both CSS query methods.

```html
<!doctype html>
<meta charset="utf-8">
<section id="courses"><p class="course">JavaScript</p><p class="course">HTML</p></section>
<input name="student" value="Mira">
<script>
  console.log(document.querySelectorAll('#courses .course, input[name="student"]').length);
</script>
```

**Expected output** — `3`.

### Scoped search

```javascript
element.querySelector(cssSelector)
```

Find the section first. Then look inside it for the last course.

```html
<!doctype html>
<meta charset="utf-8">
<section id="courses"><p class="course">JavaScript</p><p class="course">HTML</p></section>
<input name="student" value="Mira">
<script>
  const section = document.querySelector('#courses');
  console.log(section.querySelector('.course:last-child').textContent);
</script>
```

**Expected output** — `HTML`.

### Live and static results

```javascript
collection.length
```

Create both results before appending another match. A live result updates automatically. A static result keeps its original membership, but its elements can still change.

```html
<!doctype html>
<meta charset="utf-8">
<section id="courses"><p class="course">JavaScript</p><p class="course">HTML</p></section>
<input name="student" value="Mira">
<script>
  const live = document.getElementsByClassName('course');
  const snapshot = document.querySelectorAll('.course');
  const course = document.createElement('p');
  course.className = 'course';
  course.textContent = 'CSS';
  document.querySelector('#courses').append(course);
  console.log(live.length, snapshot.length);
</script>
```

**Expected output** — `3 2`.

### Indexed for loop

```javascript
for (let i = 0; i < list.length; i++) { /* use list[i] */ }
```

Read each member by its zero-based index.

```html
<!doctype html>
<meta charset="utf-8">
<section id="courses"><p class="course">JavaScript</p><p class="course">HTML</p></section>
<input name="student" value="Mira">
<script>
  const list = document.getElementsByTagName('p');
  for (let i = 0; i < list.length; i++) {
    console.log(i, list[i].textContent);
  }
</script>
```

**Expected output** — `0 JavaScript`, then `1 HTML`.

### for...of loop

```javascript
for (const element of list) { /* use element */ }
```

Iterate over values directly when the index is unnecessary.

```html
<!doctype html>
<meta charset="utf-8">
<section id="courses"><p class="course">JavaScript</p><p class="course">HTML</p></section>
<input name="student" value="Mira">
<script>
  for (const element of document.querySelectorAll('.course')) {
    console.log(element.textContent);
  }
</script>
```

**Expected output** — `JavaScript`, then `HTML`.

### forEach()

```javascript
nodeList.forEach(callback)
```

A `NodeList` supports `forEach`. The callback receives the node, index, and list. `HTMLCollection` has no `forEach` method.

```html
<!doctype html>
<meta charset="utf-8">
<section id="courses"><p class="course">JavaScript</p><p class="course">HTML</p></section>
<input name="student" value="Mira">
<script>
  document.querySelectorAll('.course').forEach((element, index) => {
    console.log(index, element.textContent);
  });
</script>
```

**Expected output** — Both course names and their indices.

### Array.from()

```javascript
Array.from(collection, mapCallback)
```

Create an array from a collection. An optional mapping callback transforms each item.

```html
<!doctype html>
<meta charset="utf-8">
<section id="courses"><p class="course">JavaScript</p><p class="course">HTML</p></section>
<input name="student" value="Mira">
<script>
  const names = Array.from(document.getElementsByClassName('course'), element => element.textContent);
  console.log(names.join(', '));
</script>
```

**Expected output** — `JavaScript, HTML`.

### Missing elements

```javascript
if (element) { /* use element */ }
```

Guard a single result before reading its properties. Use `.length` to check a collection.

```html
<!doctype html>
<meta charset="utf-8">
<section id="courses"><p class="course">JavaScript</p><p class="course">HTML</p></section>
<input name="student" value="Mira">
<script>
  const element = document.querySelector('#missing');
  if (!element) console.log('No match');
  console.log(document.querySelectorAll('#missing').length);
</script>
```

**Expected output** — `No match`, then `0`.

| Method | Matches | Result when found | No match |
| --- | --- | --- | --- |
| getElementById | ID | Element | null |
| getElementsByClassName | Classes | Live HTMLCollection | Empty collection |
| getElementsByTagName | Tag | Live HTMLCollection | Empty collection |
| getElementsByName | Name | Live NodeList | Empty list |
| querySelector | CSS | First Element | null |
| querySelectorAll | CSS | Static NodeList | Empty list |

## Real-world example

On a course page, use `document.querySelector('#courses')` to find the section and `section.querySelectorAll('.course')` to work only with cards in that section.

## Step-by-step walkthrough

### Choose and test a selector

1. Find the `id="courses"` container with `getElementById('courses')`.
2. Use the container as the starting point for a CSS query if other sections can reuse `.course`.
3. Use `querySelector()` for the first course or `querySelectorAll()` for every course.
4. Check for `null` or an empty list before using a result that might be missing.

## Common mistakes

Using `#` with `getElementById`, treating a collection as one element, or removing nodes while advancing a forward index through a live collection.

## Best practices

Use unique IDs. Choose a scoped CSS query for component code. Take an array snapshot with `Array.from()` before removing matches during iteration.

## Student practical tasks

Create a timetable with three rows. Find one row by ID, list all rows, then repeat with a selector scoped to the timetable.

---
title: "DOM Form Handling"
description: "Read form controls, intercept submission, and collect data with FormData."
sidebar:
  order: 9
---

## Introduction

Read form controls, intercept submission, and collect data with FormData.

## Definition

Form handling uses DOM interfaces for controls and events, then optionally serializes their values with the `FormData` browser API.

## Why is it required?

Use it to collect registrations, update bills, and read the choices a user made.

## How does it work?

Find the form and its controls. Give fields names for data collection and labels for interaction. Handle the form’s `submit` event and decide whether to let the browser navigate. `requestSubmit()` triggers normal submission and validation. The older `submit()` method bypasses validation and does not fire the `submit` event.

## Syntax, parameters, return values, and examples

:::tip
Save each HTML block in a fresh `example.html` file and open it in a browser. Open the developer console for examples that use `console.log()`.
:::

### document.forms

```javascript
document.forms.namedItem(name)
```

`document.forms` is an `HTMLCollection`. Look up the named form or receive `null`.

```html
<!doctype html>
<meta charset="utf-8">
<form id="registration" name="registration">
  <label>Name <input name="student" value="Mira"></label>
  <label>Age <input name="age" type="number" value="19"></label>
  <label>Email <input name="email" type="email" value="mira@example.test"></label>
  <label>Password <input name="password" type="password"></label>
  <label>Notes <textarea name="notes">Morning batch</textarea></label>
  <fieldset><legend>Schedule</legend>
    <label><input type="radio" name="schedule" value="am" checked> Morning</label>
    <label><input type="radio" name="schedule" value="pm"> Evening</label>
  </fieldset>
  <label><input name="newsletter" type="checkbox" value="yes" checked> Newsletter</label>
  <label>Program <select name="program"><option>BCA</option><option>BBA</option></select></label>
  <label>Topics <select name="topic" multiple>
    <option value="html" selected>HTML</option>
    <option value="css" selected>CSS</option>
  </select></label>
  <button>Register</button><button type="reset">Restore defaults</button>
</form>
<p id="result" role="status"></p>
<script>
  const form = document.forms.namedItem('registration');
  console.log(document.forms.length, document.forms.namedItem('registration').tagName);
</script>
```

**Expected output** — `1 FORM`.

### form.elements

```javascript
form.elements.namedItem(name)
```

`form.elements` exposes listed controls by index or name. A shared name can return a `RadioNodeList`.

```html
<!doctype html>
<meta charset="utf-8">
<form id="registration" name="registration">
  <label>Name <input name="student" value="Mira"></label>
  <label>Age <input name="age" type="number" value="19"></label>
  <label>Email <input name="email" type="email" value="mira@example.test"></label>
  <label>Password <input name="password" type="password"></label>
  <label>Notes <textarea name="notes">Morning batch</textarea></label>
  <fieldset><legend>Schedule</legend>
    <label><input type="radio" name="schedule" value="am" checked> Morning</label>
    <label><input type="radio" name="schedule" value="pm"> Evening</label>
  </fieldset>
  <label><input name="newsletter" type="checkbox" value="yes" checked> Newsletter</label>
  <label>Program <select name="program"><option>BCA</option><option>BBA</option></select></label>
  <label>Topics <select name="topic" multiple>
    <option value="html" selected>HTML</option>
    <option value="css" selected>CSS</option>
  </select></label>
  <button>Register</button><button type="reset">Restore defaults</button>
</form>
<p id="result" role="status"></p>
<script>
  const form = document.forms.namedItem('registration');
  console.log(form.elements.namedItem('student').value);
</script>
```

**Expected output** — `Mira`.

### Text, email, password, and textarea

```javascript
control.value
```

All four expose strings. Use password values for the intended submission and avoid displaying or logging them.

```html
<!doctype html>
<meta charset="utf-8">
<form id="registration" name="registration">
  <label>Name <input name="student" value="Mira"></label>
  <label>Age <input name="age" type="number" value="19"></label>
  <label>Email <input name="email" type="email" value="mira@example.test"></label>
  <label>Password <input name="password" type="password"></label>
  <label>Notes <textarea name="notes">Morning batch</textarea></label>
  <fieldset><legend>Schedule</legend>
    <label><input type="radio" name="schedule" value="am" checked> Morning</label>
    <label><input type="radio" name="schedule" value="pm"> Evening</label>
  </fieldset>
  <label><input name="newsletter" type="checkbox" value="yes" checked> Newsletter</label>
  <label>Program <select name="program"><option>BCA</option><option>BBA</option></select></label>
  <label>Topics <select name="topic" multiple>
    <option value="html" selected>HTML</option>
    <option value="css" selected>CSS</option>
  </select></label>
  <button>Register</button><button type="reset">Restore defaults</button>
</form>
<p id="result" role="status"></p>
<script>
  const form = document.forms.namedItem('registration');
  console.log(form.elements.student.value, form.elements.email.value, form.elements.notes.value);
  console.log(form.elements.password.value.length);
</script>
```

**Expected output** — The sample name, email and notes appear in the console. The password length is zero.

### valueAsNumber

```javascript
input.valueAsNumber
```

Returns a number for a valid numeric value or `NaN` when empty or unconvertible.

```html
<!doctype html>
<meta charset="utf-8">
<form id="registration" name="registration">
  <label>Name <input name="student" value="Mira"></label>
  <label>Age <input name="age" type="number" value="19"></label>
  <label>Email <input name="email" type="email" value="mira@example.test"></label>
  <label>Password <input name="password" type="password"></label>
  <label>Notes <textarea name="notes">Morning batch</textarea></label>
  <fieldset><legend>Schedule</legend>
    <label><input type="radio" name="schedule" value="am" checked> Morning</label>
    <label><input type="radio" name="schedule" value="pm"> Evening</label>
  </fieldset>
  <label><input name="newsletter" type="checkbox" value="yes" checked> Newsletter</label>
  <label>Program <select name="program"><option>BCA</option><option>BBA</option></select></label>
  <label>Topics <select name="topic" multiple>
    <option value="html" selected>HTML</option>
    <option value="css" selected>CSS</option>
  </select></label>
  <button>Register</button><button type="reset">Restore defaults</button>
</form>
<p id="result" role="status"></p>
<script>
  const form = document.forms.namedItem('registration');
  console.log(form.elements.age.valueAsNumber + 1);
</script>
```

**Expected output** — `20`.

### Radio buttons

```javascript
form.elements.schedule.value
```

Read the selected value from the named radio group. It is an empty string if none is selected.

```html
<!doctype html>
<meta charset="utf-8">
<form id="registration" name="registration">
  <label>Name <input name="student" value="Mira"></label>
  <label>Age <input name="age" type="number" value="19"></label>
  <label>Email <input name="email" type="email" value="mira@example.test"></label>
  <label>Password <input name="password" type="password"></label>
  <label>Notes <textarea name="notes">Morning batch</textarea></label>
  <fieldset><legend>Schedule</legend>
    <label><input type="radio" name="schedule" value="am" checked> Morning</label>
    <label><input type="radio" name="schedule" value="pm"> Evening</label>
  </fieldset>
  <label><input name="newsletter" type="checkbox" value="yes" checked> Newsletter</label>
  <label>Program <select name="program"><option>BCA</option><option>BBA</option></select></label>
  <label>Topics <select name="topic" multiple>
    <option value="html" selected>HTML</option>
    <option value="css" selected>CSS</option>
  </select></label>
  <button>Register</button><button type="reset">Restore defaults</button>
</form>
<p id="result" role="status"></p>
<script>
  const form = document.forms.namedItem('registration');
  console.log(form.elements.schedule.value);
</script>
```

**Expected output** — `am`.

### Checkbox checked state

```javascript
checkbox.checked
```

Read the boolean. The checkbox’s `value` is its submission value and can exist even when unchecked.

```html
<!doctype html>
<meta charset="utf-8">
<form id="registration" name="registration">
  <label>Name <input name="student" value="Mira"></label>
  <label>Age <input name="age" type="number" value="19"></label>
  <label>Email <input name="email" type="email" value="mira@example.test"></label>
  <label>Password <input name="password" type="password"></label>
  <label>Notes <textarea name="notes">Morning batch</textarea></label>
  <fieldset><legend>Schedule</legend>
    <label><input type="radio" name="schedule" value="am" checked> Morning</label>
    <label><input type="radio" name="schedule" value="pm"> Evening</label>
  </fieldset>
  <label><input name="newsletter" type="checkbox" value="yes" checked> Newsletter</label>
  <label>Program <select name="program"><option>BCA</option><option>BBA</option></select></label>
  <label>Topics <select name="topic" multiple>
    <option value="html" selected>HTML</option>
    <option value="css" selected>CSS</option>
  </select></label>
  <button>Register</button><button type="reset">Restore defaults</button>
</form>
<p id="result" role="status"></p>
<script>
  const form = document.forms.namedItem('registration');
  const newsletter = form.elements.newsletter;
  console.log(newsletter.checked, newsletter.value);
</script>
```

**Expected output** — `true yes`.

### Single select and selectedIndex

```javascript
select.selectedIndex; select.value;
```

`selectedIndex` is the first selected index, or `-1`. `value` gives the first selected option value, or an empty string.

```html
<!doctype html>
<meta charset="utf-8">
<form id="registration" name="registration">
  <label>Name <input name="student" value="Mira"></label>
  <label>Age <input name="age" type="number" value="19"></label>
  <label>Email <input name="email" type="email" value="mira@example.test"></label>
  <label>Password <input name="password" type="password"></label>
  <label>Notes <textarea name="notes">Morning batch</textarea></label>
  <fieldset><legend>Schedule</legend>
    <label><input type="radio" name="schedule" value="am" checked> Morning</label>
    <label><input type="radio" name="schedule" value="pm"> Evening</label>
  </fieldset>
  <label><input name="newsletter" type="checkbox" value="yes" checked> Newsletter</label>
  <label>Program <select name="program"><option>BCA</option><option>BBA</option></select></label>
  <label>Topics <select name="topic" multiple>
    <option value="html" selected>HTML</option>
    <option value="css" selected>CSS</option>
  </select></label>
  <button>Register</button><button type="reset">Restore defaults</button>
</form>
<p id="result" role="status"></p>
<script>
  const form = document.forms.namedItem('registration');
  console.log(form.elements.program.selectedIndex, form.elements.program.value);
</script>
```

**Expected output** — `0 BCA`.

### Multiple select and selectedOptions

```javascript
Array.from(select.selectedOptions, option => option.value)
```

`selectedOptions` is a collection. Map it to an array to retain all selections.

```html
<!doctype html>
<meta charset="utf-8">
<form id="registration" name="registration">
  <label>Name <input name="student" value="Mira"></label>
  <label>Age <input name="age" type="number" value="19"></label>
  <label>Email <input name="email" type="email" value="mira@example.test"></label>
  <label>Password <input name="password" type="password"></label>
  <label>Notes <textarea name="notes">Morning batch</textarea></label>
  <fieldset><legend>Schedule</legend>
    <label><input type="radio" name="schedule" value="am" checked> Morning</label>
    <label><input type="radio" name="schedule" value="pm"> Evening</label>
  </fieldset>
  <label><input name="newsletter" type="checkbox" value="yes" checked> Newsletter</label>
  <label>Program <select name="program"><option>BCA</option><option>BBA</option></select></label>
  <label>Topics <select name="topic" multiple>
    <option value="html" selected>HTML</option>
    <option value="css" selected>CSS</option>
  </select></label>
  <button>Register</button><button type="reset">Restore defaults</button>
</form>
<p id="result" role="status"></p>
<script>
  const form = document.forms.namedItem('registration');
  console.log(Array.from(form.elements.topic.selectedOptions, option => option.value));
</script>
```

**Expected output** — `['html', 'css']`.

### Form submission

```javascript
form.addEventListener('submit', listener)
```

Listen on the form so pressing Enter also works. Cancel navigation for a client-side example.

```html
<!doctype html>
<meta charset="utf-8">
<form id="registration" name="registration">
  <label>Name <input name="student" value="Mira"></label>
  <label>Age <input name="age" type="number" value="19"></label>
  <label>Email <input name="email" type="email" value="mira@example.test"></label>
  <label>Password <input name="password" type="password"></label>
  <label>Notes <textarea name="notes">Morning batch</textarea></label>
  <fieldset><legend>Schedule</legend>
    <label><input type="radio" name="schedule" value="am" checked> Morning</label>
    <label><input type="radio" name="schedule" value="pm"> Evening</label>
  </fieldset>
  <label><input name="newsletter" type="checkbox" value="yes" checked> Newsletter</label>
  <label>Program <select name="program"><option>BCA</option><option>BBA</option></select></label>
  <label>Topics <select name="topic" multiple>
    <option value="html" selected>HTML</option>
    <option value="css" selected>CSS</option>
  </select></label>
  <button>Register</button><button type="reset">Restore defaults</button>
</form>
<p id="result" role="status"></p>
<script>
  const form = document.forms.namedItem('registration');
  form.addEventListener('submit', event => {
    event.preventDefault();
    document.querySelector('#result').textContent = 'Registered ' + form.elements.student.value;
  });
</script>
```

**Expected output** — Register displays `Registered Mira` by default.

### Form reset

```javascript
form.reset()
```

Restores control defaults. Listen for the native reset event to clear extra interface state. `reset()` returns `undefined`.

```html
<!doctype html>
<meta charset="utf-8">
<form id="registration" name="registration">
  <label>Name <input name="student" value="Mira"></label>
  <label>Age <input name="age" type="number" value="19"></label>
  <label>Email <input name="email" type="email" value="mira@example.test"></label>
  <label>Password <input name="password" type="password"></label>
  <label>Notes <textarea name="notes">Morning batch</textarea></label>
  <fieldset><legend>Schedule</legend>
    <label><input type="radio" name="schedule" value="am" checked> Morning</label>
    <label><input type="radio" name="schedule" value="pm"> Evening</label>
  </fieldset>
  <label><input name="newsletter" type="checkbox" value="yes" checked> Newsletter</label>
  <label>Program <select name="program"><option>BCA</option><option>BBA</option></select></label>
  <label>Topics <select name="topic" multiple>
    <option value="html" selected>HTML</option>
    <option value="css" selected>CSS</option>
  </select></label>
  <button>Register</button><button type="reset">Restore defaults</button>
</form>
<p id="result" role="status"></p>
<script>
  const form = document.forms.namedItem('registration');
  form.elements.student.value = 'Asha';
  form.reset();
  console.log(form.elements.student.value);
</script>
```

**Expected output** — `Mira`.

### FormData

```javascript
new FormData(form, submitter)
```

Returns an iterable data object. Named eligible controls contribute entries. Disabled fields and unchecked choices are omitted. Optionally include the eligible submit button that submitted the form.

```html
<!doctype html>
<meta charset="utf-8">
<form id="registration" name="registration">
  <label>Name <input name="student" value="Mira"></label>
  <label>Age <input name="age" type="number" value="19"></label>
  <label>Email <input name="email" type="email" value="mira@example.test"></label>
  <label>Password <input name="password" type="password"></label>
  <label>Notes <textarea name="notes">Morning batch</textarea></label>
  <fieldset><legend>Schedule</legend>
    <label><input type="radio" name="schedule" value="am" checked> Morning</label>
    <label><input type="radio" name="schedule" value="pm"> Evening</label>
  </fieldset>
  <label><input name="newsletter" type="checkbox" value="yes" checked> Newsletter</label>
  <label>Program <select name="program"><option>BCA</option><option>BBA</option></select></label>
  <label>Topics <select name="topic" multiple>
    <option value="html" selected>HTML</option>
    <option value="css" selected>CSS</option>
  </select></label>
  <button>Register</button><button type="reset">Restore defaults</button>
</form>
<p id="result" role="status"></p>
<script>
  const form = document.forms.namedItem('registration');
  const data = new FormData(form);
  data.delete('password');
  console.log([...data]);
  console.log(data.getAll('topic'));
</script>
```

**Expected output** — The entries include both topic selections.

### Convert to an object

```javascript
Object.fromEntries(data)
```

A plain object has one value per key. For repeated names, collect the values with `getAll()`.

```html
<!doctype html>
<meta charset="utf-8">
<form id="registration" name="registration">
  <label>Name <input name="student" value="Mira"></label>
  <label>Age <input name="age" type="number" value="19"></label>
  <label>Email <input name="email" type="email" value="mira@example.test"></label>
  <label>Password <input name="password" type="password"></label>
  <label>Notes <textarea name="notes">Morning batch</textarea></label>
  <fieldset><legend>Schedule</legend>
    <label><input type="radio" name="schedule" value="am" checked> Morning</label>
    <label><input type="radio" name="schedule" value="pm"> Evening</label>
  </fieldset>
  <label><input name="newsletter" type="checkbox" value="yes" checked> Newsletter</label>
  <label>Program <select name="program"><option>BCA</option><option>BBA</option></select></label>
  <label>Topics <select name="topic" multiple>
    <option value="html" selected>HTML</option>
    <option value="css" selected>CSS</option>
  </select></label>
  <button>Register</button><button type="reset">Restore defaults</button>
</form>
<p id="result" role="status"></p>
<script>
  const form = document.forms.namedItem('registration');
  const data = new FormData(form);
  data.delete('password');
  const enrollment = Object.fromEntries(data);
  enrollment.topic = data.getAll('topic');
  console.log(enrollment);
</script>
```

**Expected output** — An object with the student details and a two-item topic array.



## Real-world example

Use the registration example above for students. Adapt it to employee information by adding `department` and `startDate` fields. For course selection, collect electives with `getAll('topic')`. For simple billing, read a quantity with `valueAsNumber`, reject `NaN`, and multiply whole paise by quantity before formatting rupees.

### Employee information form

Give each field a name, then use `FormData` to collect the selected department and start date.

```html
<!doctype html>
<meta charset="utf-8">
<form><label>Employee <input name="employee" required></label>
<label>Department <select name="department"><option>Accounts</option><option>IT</option></select></label>
<label>Start date <input name="start" type="date" required></label><button>Preview</button></form>
<p role="status"></p>
<script>
  const form = document.querySelector('form');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    document.querySelector('[role="status"]').textContent =
      data.get('employee') + ' starts in ' + data.get('department') + ' on ' + data.get('start') + '.';
  });
</script>
```

**Expected output** — Enter Mira, select IT, and choose a date to display the employee information.

### Course selection form

Several checkboxes can share one name. Only checked choices contribute entries. Read them as an array with `getAll()`.

```html
<!doctype html>
<meta charset="utf-8">
<form><fieldset><legend>Electives</legend>
<label><input name="elective" type="checkbox" value="CSS"> CSS</label>
<label><input name="elective" type="checkbox" value="DOM"> DOM</label>
</fieldset><button>Preview</button></form><p role="status"></p>
<script>
  const form = document.querySelector('form');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const courses = new FormData(form).getAll('elective');
    document.querySelector('[role="status"]').textContent = courses.join(', ') || 'No electives selected.';
  });
</script>
```

**Expected output** — Tick both checkboxes and submit to show `CSS, DOM`.

### Simple billing form

Read a numeric quantity, verify it meets the field constraints, then multiply it by the unit cost in paise.

```html
<!doctype html>
<meta charset="utf-8">
<form><label>Quantity <input name="quantity" type="number" min="1" max="1000" required></label><button>Calculate</button><button type="reset">Clear</button></form>
<p><output aria-live="polite"></output></p>
<script>
  const form = document.querySelector('form');
  const output = document.querySelector('output');
  const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const quantity = form.elements.quantity.valueAsNumber;
    output.textContent = money.format(quantity * 2500 / 100);
  });
  form.addEventListener('reset', () => { output.textContent = ''; });
</script>
```

**Expected output** — A quantity of 3 displays ₹75.00. Clear resets the quantity and output.

## Step-by-step walkthrough

### Collect a form submission

1. Give every control you want to submit a `name`.
2. Listen for `submit` on the form and cancel its default navigation in the lab.
3. Create a `FormData` object from the form and read single fields with `get()`.
4. Read repeated values with `getAll()` and insert a text summary into the page.

## Common mistakes

Reading every input through `.value` even when you need a checkbox boolean, using `Object.fromEntries()` without preserving repeated fields, or naming a field `reset` and masking the form method.

## Best practices

Group related controls with `fieldset` and `legend`. Use explicit button types and keep sensitive values out of console output.

## Student practical tasks

Build an employee information form and a course selection form. Build a billing form that shows a total when the quantity changes and resets the total with its fields.

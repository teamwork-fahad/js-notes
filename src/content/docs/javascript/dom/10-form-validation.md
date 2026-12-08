---
title: "Form Validation"
description: "Validate student input with HTML constraints, custom rules, and accessible messages."
sidebar:
  order: 10
---

## Introduction

Validate student input with HTML constraints, custom rules, and accessible messages.

## Definition

Form validation checks input against required formats and business rules before using it.

## Why is it required?

Validation helps students fix mistakes close to where they entered them. A server must validate submitted data independently because requests can bypass browser checks.

## How does it work?

Declare simple rules with `required`, `type`, `min`, `max`, `step`, `minlength`, and `pattern`. Use JavaScript for rules that span multiple fields, such as matching passwords. Native validation runs before ordinary submission. Use `novalidate` when the application presents its own feedback and explicitly checks validity in the submit handler.

## Syntax, parameters, return values, and examples

:::tip
Save each HTML block in a fresh `example.html` file and open it in a browser. Open the developer console for examples that use `console.log()`.
:::

### validity

```javascript
control.validity
```

Returns a `ValidityState` with flags such as `valueMissing`, `typeMismatch`, `patternMismatch`, `tooShort`, `rangeUnderflow`, `rangeOverflow`, and `valid`.

```html
<!doctype html>
<meta charset="utf-8">
<form><label>Age <input id="age" name="age" type="number" min="16" max="100" required></label><button>Continue</button></form>
<script>
  const age = document.querySelector('#age');
  console.log(age.validity.valueMissing);
  age.value = '14';
  console.log(age.validity.rangeUnderflow);
</script>
```

**Expected output** — `true`, then `true`.

### validationMessage

```javascript
control.validationMessage
```

Read the browser’s localized message. A valid control normally returns an empty string.

```html
<!doctype html>
<meta charset="utf-8">
<form><label>Age <input id="age" name="age" type="number" min="16" max="100" required></label><button>Continue</button></form>
<script>
  const age = document.querySelector('#age');
  console.log(age.validationMessage);
</script>
```

**Expected output** — The browser’s required-field message.

### checkValidity()

```javascript
element.checkValidity()
```

Returns a boolean. Invalid eligible controls receive an `invalid` event. This method does not display the browser validation popup.

```html
<!doctype html>
<meta charset="utf-8">
<form><label>Age <input id="age" name="age" type="number" min="16" max="100" required></label><button>Continue</button></form>
<script>
  const form = document.querySelector('form');
  console.log(form.checkValidity());
</script>
```

**Expected output** — `false` while the field is empty.

### reportValidity()

```javascript
element.reportValidity()
```

Checks validity and asks the browser to show feedback for uncanceled invalid events. Returns a boolean.

```html
<!doctype html>
<meta charset="utf-8">
<form><label>Age <input id="age" name="age" type="number" min="16" max="100" required></label><button>Continue</button></form>
<script>
  document.querySelector('form').reportValidity();
</script>
```

**Expected output** — The browser shows its missing-age message.

### setCustomValidity()

```javascript
control.setCustomValidity(message)
```

A nonempty string sets a custom error. Reset it to an empty string once the value is acceptable. The method returns `undefined`.

```html
<!doctype html>
<meta charset="utf-8">
<form><label>Age <input id="age" name="age" type="number" min="16" max="100" required></label><button>Continue</button></form>
<script>
  const age = document.querySelector('#age');
  age.value = '19';
  age.setCustomValidity('Enrollment period is closed.');
  console.log(age.validity.customError, age.validationMessage);
  age.setCustomValidity('');
  console.log(age.validity.valid);
</script>
```

**Expected output** — `true` with the custom message, then `true` for validity.

### Complete student registration form

```javascript
form.addEventListener('submit', handleSubmission)
```

Declare the native rules in HTML. Update cross-field rules as the user edits, then render field-specific messages and focus the first invalid control on submission. Update errors while editing after the first submit attempt. Reset removes the extra feedback and clears custom errors.

```html
<!doctype html>
<meta charset="utf-8">
<style>
  [aria-invalid="true"] { outline: 2px solid #b91c1c; }
  #errors { font-weight: 600; }
</style>
<form id="registration" novalidate>
  <p><label>Full name <input name="student" required autocomplete="name"></label></p>
  <p><label>Email <input name="email" required type="email" autocomplete="email"></label></p>
  <p><label>Mobile <input name="mobile" required type="tel" pattern="[0-9]{10}" aria-describedby="mobileHint"></label></p>
  <p id="mobileHint">Enter 10 digits for this classroom exercise.</p>
  <p><label>Age <input name="age" required type="number" min="16" max="100" step="1"></label></p>
  <p><label>Password <input name="password" required type="password" minlength="8" autocomplete="new-password"></label></p>
  <p><label>Confirm password <input name="confirmation" required type="password" autocomplete="new-password"></label></p>
  <fieldset>
    <legend>Batch</legend>
    <label><input type="radio" name="batch" value="morning" required> Morning</label>
    <label><input type="radio" name="batch" value="evening" required> Evening</label>
  </fieldset>
  <p><label>Course <select name="course" required>
    <option value="">Choose a course</option><option value="js">JavaScript</option><option value="css">CSS</option>
  </select></label></p>
  <p><label><input type="checkbox" name="consent" required> I accept the classroom terms</label></p>
  <button>Register</button> <button type="reset">Clear</button>
</form>
<ul id="errors" aria-live="polite"></ul>
<p id="status" role="status"></p>
<script>
  const form = document.querySelector('#registration');
  const errors = document.querySelector('#errors');
  const status = document.querySelector('#status');
  const fields = Array.from(form.elements).filter(field => field.willValidate && field.name);
  let submitted = false;
  
  function updateRules() {
    const { student, password, confirmation } = form.elements;
    const name = student.value.trim();
    student.setCustomValidity(student.value && !/\p{L}/u.test(name)
      ? 'Enter a name containing at least one letter.' : '');
    confirmation.setCustomValidity(confirmation.value && confirmation.value !== password.value
      ? 'Enter the same password in both fields.' : '');
  }
  
  function showErrors() {
    errors.replaceChildren();
    for (const field of fields) {
      if (field.name === 'batch' && field.value === 'evening') {
        if (!field.validity.valid) field.setAttribute('aria-invalid', 'true');
        else field.removeAttribute('aria-invalid');
        continue;
      }
      if (field.validity.valid) {
        field.removeAttribute('aria-invalid');
        field.removeAttribute('aria-errormessage');
        continue;
      }
      field.setAttribute('aria-invalid', 'true');
      const item = document.createElement('li');
      item.id = 'error-' + field.name;
      item.textContent = field.name + ': ' + field.validationMessage;
      field.setAttribute('aria-errormessage', item.id);
      if (field.name === 'batch') {
        form.querySelector('[value="evening"]').setAttribute('aria-errormessage', item.id);
      }
      errors.append(item);
    }
    if (form.elements.batch.value) {
      form.querySelector('[value="evening"]').removeAttribute('aria-errormessage');
    }
  }
  
  form.addEventListener('input', () => {
    updateRules();
    status.textContent = '';
    if (submitted) showErrors();
  });
  
  form.addEventListener('submit', event => {
    event.preventDefault();
    submitted = true;
    updateRules();
    showErrors();
    if (!form.checkValidity()) {
      fields.find(field => !field.validity.valid)?.focus();
      return;
    }
    status.textContent = 'Registration passed the classroom checks.';
  });
  
  form.addEventListener('reset', () => {
    submitted = false;
    for (const field of fields) {
      field.setCustomValidity('');
      field.removeAttribute('aria-invalid');
      field.removeAttribute('aria-errormessage');
    }
    errors.replaceChildren();
    status.textContent = '';
  });
</script>
```

**Expected output** — An empty submission shows form errors. Correcting the fields updates them. A valid submission shows the success message without a network request.



## Real-world example

A course enrollment server should recheck the submitted course, age policy, and any account requirements before storing the registration. The browser checks the shape of an email address. A confirmation email can verify access to the address.

## Step-by-step walkthrough

### Trace an enrollment attempt

1. Start with HTML constraints for required fields, numeric limits, and the mobile format.
2. Validate the name and password confirmation in `updateRules()`. Clear custom errors when the values become acceptable.
3. On submit, mark invalid controls, render their messages, and use `checkValidity()` to decide whether to display success.
4. Focus the first invalid field on an unsuccessful attempt. After that attempt, update the errors as the student edits.

## Common mistakes

Using a mobile number as a numeric input and losing leading zeros. Treating all human names as ASCII. Forgetting to clear custom validity or defaulting a required dropdown to a valid option.

## Best practices

Use clear instructions, accessible labels, error text, and a visible field state. Use radio groups for one required choice, a checkbox for explicit agreement, and a select placeholder with an empty value. Keep the 10-digit regular expression specific to this lab.

## Student practical tasks

Try a blank name, invalid email, short password, mismatched confirmation, age 15, missing batch, missing course, and unchecked agreement. Fix each value and verify that Reset clears messages. Add an optional alternate contact field.

---
title: "Forms: submit and validate"
minutes: 25
open: script.js
---

A text field and a button next to it work. A **form** works better: it sends when you click the button and also when you press Enter in a field, and the browser knows that the fields belong together. One event tells you that the user is done: `submit`.

## Answer

```html file=index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>New order</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <h1>New order</h1>

    <form id="order">
      <label for="product">Product</label>
      <input id="product" name="product" type="text">

      <label for="cases">Cases</label>
      <input id="cases" name="cases" type="number" value="1">

      <button type="submit">Add order</button>
    </form>

    <p id="error" class="error"></p>
    <p id="count" class="note">Orders: 0</p>
    <ul id="orders"></ul>

    <script src="script.js"></script>
  </body>
</html>
```

```css file=style.css
body {
  margin: 0;
  padding: 24px;
  font-family: Arial, sans-serif;
  color: #1f2933;
  background: #f5f7fa;
}

h1 {
  margin: 0 0 16px;
}

button {
  padding: 10px 16px;
  border: 0;
  border-radius: 8px;
  background: #1d4ed8;
  color: white;
  font-size: 1rem;
  cursor: pointer;
}

button.quiet {
  background: #d9e2ec;
  color: #1f2933;
}

label {
  display: block;
  margin-top: 12px;
  font-weight: bold;
}

input {
  display: block;
  width: 100%;
  max-width: 260px;
  margin-bottom: 12px;
  padding: 8px 10px;
  border: 2px solid #9aa5b1;
  border-radius: 8px;
  font-size: 1rem;
}

.error {
  min-height: 1.5em;
  font-weight: bold;
  color: #b42318;
}

.note {
  color: #52606d;
}

#orders {
  max-width: 320px;
  margin: 0;
  padding: 0;
  list-style: none;
}

#orders li {
  margin-bottom: 8px;
  padding: 10px 12px;
  border: 2px solid #9aa5b1;
  border-radius: 8px;
  background: white;
}

#orders li.big {
  border-color: #1d4ed8;
  background: #dbeafe;
  font-weight: bold;
}
```

```js file=script.js
const form = document.querySelector("#order");
const productInput = document.querySelector("#product");
const casesInput = document.querySelector("#cases");
const error = document.querySelector("#error");
const orders = document.querySelector("#orders");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const product = productInput.value.trim();
  const cases = Number(casesInput.value);

  if (product === "") {
    error.textContent = "Type a product name.";
    return;
  }

  error.textContent = "";
  const item = document.createElement("li");
  item.textContent = `${product}: ${cases} cases`;
  orders.append(item);
  form.reset();
});
```

## Starter

```html file=index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>New order</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <h1>New order</h1>

    <form id="order">
      <label for="product">Product</label>
      <input id="product" name="product" type="text">

      <label for="cases">Cases</label>
      <input id="cases" name="cases" type="number" value="1">

      <button type="submit">Add order</button>
    </form>

    <p id="error" class="error"></p>
    <p id="count" class="note">Orders: 0</p>
    <ul id="orders"></ul>

    <script src="script.js"></script>
  </body>
</html>
```

```css file=style.css
body {
  margin: 0;
  padding: 24px;
  font-family: Arial, sans-serif;
  color: #1f2933;
  background: #f5f7fa;
}

h1 {
  margin: 0 0 16px;
}

button {
  padding: 10px 16px;
  border: 0;
  border-radius: 8px;
  background: #1d4ed8;
  color: white;
  font-size: 1rem;
  cursor: pointer;
}

button.quiet {
  background: #d9e2ec;
  color: #1f2933;
}

label {
  display: block;
  margin-top: 12px;
  font-weight: bold;
}

input {
  display: block;
  width: 100%;
  max-width: 260px;
  margin-bottom: 12px;
  padding: 8px 10px;
  border: 2px solid #9aa5b1;
  border-radius: 8px;
  font-size: 1rem;
}

.error {
  min-height: 1.5em;
  font-weight: bold;
  color: #b42318;
}

.note {
  color: #52606d;
}

#orders {
  max-width: 320px;
  margin: 0;
  padding: 0;
  list-style: none;
}

#orders li {
  margin-bottom: 8px;
  padding: 10px 12px;
  border: 2px solid #9aa5b1;
  border-radius: 8px;
  background: white;
}

#orders li.big {
  border-color: #1d4ed8;
  background: #dbeafe;
  font-weight: bold;
}
```

## Explanation

- `<form id="order">` In the HTML, the two fields and the button are inside a form. The button has `type="submit"`.
- `form.addEventListener("submit", …)` The listener is on the **form**, not on the button. The event `submit` happens when the user clicks the button, and also when the user presses Enter in one of the fields. One listener for both.
- `function (event) {` A listener can take a parameter. The browser fills it with an object that describes what happened: the **event object**.
- `event.preventDefault();` The most important line. A form was made to send its data to a server and load a new page. That is its default. You want to stay on this page and handle the data yourself, so you tell the browser not to do its default thing.
- Try it: put `//` in front of that line and send the form. A yellow note in the result says "Form sent with: …". On a real page, the browser would now load another page, and your list would be gone. Take the `//` away again.
- `if (product === "") { … return; }` This is **validation**: checking what the user typed before you use it. When something is wrong, you say what is wrong, and `return` stops the function. Nothing is added.
- `error.textContent = "";` The other way around matters too: when the data is good, an old error message must go away.
- `form.reset();` Puts every field of the form back to how it was in the HTML. The user can type the next order right away.

A good error message says what to do: "Type a product name." A bad one only says that something is wrong: "Invalid input."

## Twist

1. A second rule: the number of cases must be 1 or more. If it is not, the message is `Cases must be 1 or more.`
2. An order of 100 cases or more gets the class `big`.
3. The line `#count` follows the list: `Orders: 3`.

## Checks

- A good order is added to the list, and the form is ready for the next one :: (() => { const f = document.querySelector('#order'); const p = document.querySelector('#product'); const c = document.querySelector('#cases'); const list = document.querySelector('#orders'); const n = list.children.length; p.value = '  Water '; c.value = '48'; f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); return list.children.length === n + 1 && list.lastElementChild.textContent.trim() === 'Water: 48 cases' && p.value === ''; })()
- The listener keeps the browser from sending the form away :: (() => { const f = document.querySelector('#order'); let kept = false; const spy = (e) => { kept = e.defaultPrevented; }; document.addEventListener('submit', spy); document.querySelector('#product').value = 'Tea'; document.querySelector('#cases').value = '2'; f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); document.removeEventListener('submit', spy); return kept; })()
- Without a product name, nothing is added and the message says what to do :: (() => { const f = document.querySelector('#order'); const list = document.querySelector('#orders'); const n = list.children.length; document.querySelector('#product').value = '   '; document.querySelector('#cases').value = '5'; f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); return list.children.length === n && document.querySelector('#error').textContent.trim() === 'Type a product name.'; })()
- With 0 cases nothing is added either, and a good order takes the message away :: (() => { const f = document.querySelector('#order'); const p = document.querySelector('#product'); const c = document.querySelector('#cases'); const e = document.querySelector('#error'); const list = document.querySelector('#orders'); const n = list.children.length; const send = (a, b) => { p.value = a; c.value = b; f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); }; send('Rice', '0'); const zero = list.children.length === n && e.textContent.trim() === 'Cases must be 1 or more.'; send('Rice', '-4'); const minus = list.children.length === n && e.textContent.trim() === 'Cases must be 1 or more.'; send('Rice', '7'); return zero && minus && list.children.length === n + 1 && e.textContent.trim() === ''; })()
- An order of 100 cases or more gets the class big :: (() => { const f = document.querySelector('#order'); const p = document.querySelector('#product'); const c = document.querySelector('#cases'); const list = document.querySelector('#orders'); const send = (a, b) => { p.value = a; c.value = b; f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); }; const n = list.children.length; send('Soda', '100'); const big = list.children.length === n + 1 && list.lastElementChild.classList.contains('big'); send('Soda', '99'); return big && list.children.length === n + 2 && !list.lastElementChild.classList.contains('big'); })()
- The line with the number of orders follows the list :: (() => { const f = document.querySelector('#order'); document.querySelector('#product').value = 'Milk'; document.querySelector('#cases').value = '3'; f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); const n = document.querySelector('#orders').children.length; return n > 0 && document.querySelector('#count').textContent.trim() === 'Orders: ' + n; })()

## Twist answer

```js file=script.js
const form = document.querySelector("#order");
const productInput = document.querySelector("#product");
const casesInput = document.querySelector("#cases");
const error = document.querySelector("#error");
const orders = document.querySelector("#orders");
const count = document.querySelector("#count");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const product = productInput.value.trim();
  const cases = Number(casesInput.value);

  if (product === "") {
    error.textContent = "Type a product name.";
    return;
  }
  if (cases < 1) {
    error.textContent = "Cases must be 1 or more.";
    return;
  }

  error.textContent = "";
  const item = document.createElement("li");
  item.textContent = `${product}: ${cases} cases`;
  if (cases >= 100) {
    item.classList.add("big");
  }
  orders.append(item);
  count.textContent = `Orders: ${orders.children.length}`;
  form.reset();
});
```

## What changed

- The two rules stand under each other, each with its own message and its own `return`. Rules first, work after. When every rule is passed, the data is good and the rest of the function can trust it.
- `if (cases < 1)` An empty cases field gives `Number("")`, which is 0. So the same rule catches an empty field too.
- The order of the rules decides which message the user sees when two things are wrong. Put the first field first.
- HTML can do some checks by itself, with attributes like `required` and `min="1"`. They are good to add. But checks in JavaScript are the ones you fully control, and you need them anyway for rules that HTML does not know.

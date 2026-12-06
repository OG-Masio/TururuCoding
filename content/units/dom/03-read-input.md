---
title: "Read what the user typed"
minutes: 20
open: script.js
---

A button gives you one fact: it was clicked. A text field gives you much more: whatever the user types. Reading a field takes one property, and one thing to watch out for.

## Answer

```html file=index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Label maker</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <h1>Label maker</h1>

    <label for="product">Product</label>
    <input id="product" type="text" placeholder="Water">

    <label for="cases">Cases</label>
    <input id="cases" type="number" value="48">

    <p id="preview" class="label">Type a product name.</p>
    <p id="weight" class="note"></p>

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

label {
  display: block;
  margin-top: 12px;
  font-weight: bold;
}

input {
  width: 100%;
  max-width: 260px;
  padding: 8px 10px;
  border: 2px solid #9aa5b1;
  border-radius: 8px;
  font-size: 1rem;
}

.label {
  max-width: 320px;
  margin: 20px 0 8px;
  padding: 16px;
  border: 3px solid #1f2933;
  background: white;
  font-size: 1.25rem;
  font-weight: bold;
}

.note {
  min-height: 1.5em;
  color: #52606d;
}
```

```js file=script.js
const productInput = document.querySelector("#product");
const casesInput = document.querySelector("#cases");
const preview = document.querySelector("#preview");

function showLabel() {
  const product = productInput.value;
  const cases = Number(casesInput.value);
  preview.textContent = `${product}: ${cases} cases`;
}

productInput.addEventListener("input", showLabel);
casesInput.addEventListener("input", showLabel);
```

## Starter

```html file=index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Label maker</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <h1>Label maker</h1>

    <label for="product">Product</label>
    <input id="product" type="text" placeholder="Water">

    <label for="cases">Cases</label>
    <input id="cases" type="number" value="48">

    <p id="preview" class="label">Type a product name.</p>
    <p id="weight" class="note"></p>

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

label {
  display: block;
  margin-top: 12px;
  font-weight: bold;
}

input {
  width: 100%;
  max-width: 260px;
  padding: 8px 10px;
  border: 2px solid #9aa5b1;
  border-radius: 8px;
  font-size: 1rem;
}

.label {
  max-width: 320px;
  margin: 20px 0 8px;
  padding: 16px;
  border: 3px solid #1f2933;
  background: white;
  font-size: 1.25rem;
  font-weight: bold;
}

.note {
  min-height: 1.5em;
  color: #52606d;
}
```

## Explanation

Type a product in the first field of the result. The label follows every letter.

- `productInput.value` The property `value` holds what is in the field **right now**. For a paragraph you read `textContent`. For a field you read `value`.
- `Number(casesInput.value)` Here is the thing to watch out for. A `value` is **always text**, also in a field with `type="number"`. The field holds `"48"`, not `48`. `Number( )` turns the text into a number, like in lesson 3 of unit 4. Without it, `"48" + 1` gives `"481"`.
- `function showLabel() { … }` A function with a name this time, because two fields need it.
- `productInput.addEventListener("input", showLabel);` The event `input` happens every time the content of a field changes: a letter typed, a letter removed, text pasted.
- `showLabel` without round brackets. You hand the function over, you do not call it. With `showLabel()` the function would run one time, right now, and the field would get what it returns, which is nothing.
- The second field gets the same listener. Whichever field changes, the label is built again from both.

An empty number field gives `""`, and `Number("")` is `0`. So the label says "0 cases", and no error happens.

## Twist

1. Under the label, the paragraph `#weight` shows the weight. A case weighs 12.5 lb: `Weight: 600 lb`.
2. When the product field is empty, the label says `Type a product name.` again, and the weight line is empty.
3. Spaces before and after the name do not count. Text has a tool for that: `.trim()`. So `"  Tea  "` gives the label `Tea: 3 cases`, and a field with only spaces counts as empty.

## Checks

- The label follows both fields :: (() => { const set = (id, v) => { const el = document.querySelector(id); el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }; set('#cases', '20'); set('#product', 'Juice'); return document.querySelector('#preview').textContent.trim() === 'Juice: 20 cases'; })()
- The weight line shows cases times 12.5 :: (() => { const set = (id, v) => { const el = document.querySelector(id); el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }; set('#product', 'Water'); set('#cases', '48'); const a = document.querySelector('#weight').textContent.trim() === 'Weight: 600 lb'; set('#cases', '2'); return a && document.querySelector('#weight').textContent.trim() === 'Weight: 25 lb'; })()
- With an empty product, the label asks for a name and the weight line is empty :: (() => { const set = (id, v) => { const el = document.querySelector(id); el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }; set('#cases', '5'); set('#product', 'Milk'); const shown = document.querySelector('#preview').textContent.trim() === 'Milk: 5 cases' && document.querySelector('#weight').textContent.trim() !== ''; set('#product', ''); return shown && document.querySelector('#preview').textContent.trim() === 'Type a product name.' && document.querySelector('#weight').textContent.trim() === ''; })()
- Spaces around the name do not count :: (() => { const set = (id, v) => { const el = document.querySelector(id); el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }; set('#cases', '3'); set('#product', '  Tea  '); const a = document.querySelector('#preview').textContent.trim() === 'Tea: 3 cases'; set('#product', '   '); return a && document.querySelector('#preview').textContent.trim() === 'Type a product name.'; })()

## Twist answer

```js file=script.js
const productInput = document.querySelector("#product");
const casesInput = document.querySelector("#cases");
const preview = document.querySelector("#preview");
const weight = document.querySelector("#weight");

function showLabel() {
  const product = productInput.value.trim();
  const cases = Number(casesInput.value);

  if (product === "") {
    preview.textContent = "Type a product name.";
    weight.textContent = "";
    return;
  }

  preview.textContent = `${product}: ${cases} cases`;
  weight.textContent = `Weight: ${cases * 12.5} lb`;
}

productInput.addEventListener("input", showLabel);
casesInput.addEventListener("input", showLabel);
```

## What changed

- `productInput.value.trim()` `trim` gives the text without the spaces at both ends. Users type spaces by accident all the time. Trim what they type before you look at it.
- `if (product === "") { … return; }` The empty case comes first. `return` leaves the function, so the lines under it do not run. That saves you an `else` around the rest.
- `cases * 12.5` A sum in the hole of a template literal. It works because `cases` is a number. Take `Number( )` away and try it: text times a number still gives a number here, but text plus a number would not. Do not rely on luck. Turn the text into a number once, at the place where you read it.
- The boxes above typed into a copy of your page to test it. In the next lessons they press buttons and keys in that copy too.

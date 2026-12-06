---
title: "Change styles and classes from JavaScript"
minutes: 20
open: script.js
---

Your script can change more than text. It can change how an element looks. The best way is not to write colors in JavaScript. The CSS file already knows the looks. JavaScript only **switches a class on or off**.

## Answer

```html file=index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Pallet 0412</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <h1>Pallet 0412</h1>

    <div id="pallet" class="pallet">
      <strong>Water</strong>
      <span>48 cases</span>
    </div>

    <button id="check">Mark as checked</button>
    <button id="toggle" class="quiet">Show details</button>

    <p id="details" class="details hidden">Aisle 3. Came in on truck 12.</p>

    <p>Truck 12 is this full:</p>
    <div class="track">
      <div id="bar" class="bar"></div>
    </div>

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

.pallet {
  display: flex;
  justify-content: space-between;
  max-width: 320px;
  margin-bottom: 16px;
  padding: 16px;
  border: 3px solid #9aa5b1;
  border-radius: 8px;
  background: white;
}

.pallet.checked {
  border-color: #15803d;
  background: #dcfce7;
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

.details {
  color: #52606d;
}

.hidden {
  display: none;
}

.track {
  max-width: 320px;
  height: 16px;
  border-radius: 8px;
  background: #d9e2ec;
}

.bar {
  width: 0;
  height: 100%;
  border-radius: 8px;
  background: #1d4ed8;
}

.bar.full {
  background: #15803d;
}
```

```js file=script.js
const pallet = document.querySelector("#pallet");
const checkButton = document.querySelector("#check");

checkButton.addEventListener("click", function () {
  pallet.classList.add("checked");
});

const bar = document.querySelector("#bar");
const percent = 60;
bar.style.width = `${percent}%`;
```

## Starter

```html file=index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Pallet 0412</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <h1>Pallet 0412</h1>

    <div id="pallet" class="pallet">
      <strong>Water</strong>
      <span>48 cases</span>
    </div>

    <button id="check">Mark as checked</button>
    <button id="toggle" class="quiet">Show details</button>

    <p id="details" class="details hidden">Aisle 3. Came in on truck 12.</p>

    <p>Truck 12 is this full:</p>
    <div class="track">
      <div id="bar" class="bar"></div>
    </div>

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

.pallet {
  display: flex;
  justify-content: space-between;
  max-width: 320px;
  margin-bottom: 16px;
  padding: 16px;
  border: 3px solid #9aa5b1;
  border-radius: 8px;
  background: white;
}

.pallet.checked {
  border-color: #15803d;
  background: #dcfce7;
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

.details {
  color: #52606d;
}

.hidden {
  display: none;
}

.track {
  max-width: 320px;
  height: 16px;
  border-radius: 8px;
  background: #d9e2ec;
}

.bar {
  width: 0;
  height: 100%;
  border-radius: 8px;
  background: #1d4ed8;
}

.bar.full {
  background: #15803d;
}
```

## Explanation

Open `style.css` in your editor for a moment. It has a rule `.pallet.checked` with a green border and a green background. No element has that class yet. Your script gives it.

- `pallet.classList` Every element has a `classList`: the list of its classes, with tools to change it.
- `pallet.classList.add("checked");` Adds the class `checked` to the element. From that moment the CSS rule `.pallet.checked` applies, and the box turns green. The class name has **no dot** here: the dot is only for selectors.
- The script does not know what "checked" looks like. It only says: this pallet is checked. How that looks is the job of the CSS. Tomorrow a designer can change the green, and your script stays the same.

The second part is the blue bar.

- `bar.style.width = …` Every element also has a `style` property. Setting `style.width` writes a style on the element itself, like `style="width: 60%"` in the HTML.
- `` `${percent}%` `` The value must be text with a unit, as in CSS: `"60%"`, not `60`.
- CSS properties with a dash get a capital letter here, because a dash means minus in JavaScript: `background-color` becomes `style.backgroundColor`.

When to use which?

| Use | For | Example |
| --- | --- | --- |
| A class | A look that has a name | checked, hidden, urgent, selected |
| `style` | A value that comes from data | a width in percent, a position |

When you are not sure, use a class.

## Twist

1. A second click on the button takes the green away again. `classList.toggle("checked")` adds the class when it is not there, and removes it when it is.
2. The text of the button follows: `Undo check` while the pallet is checked, `Mark as checked` when it is not. `classList.contains("checked")` gives `true` or `false`.
3. **Show details** shows the paragraph `#details`, by taking its class `hidden` away. Click again and it hides. The text of this button switches between `Show details` and `Hide details`.
4. The truck is 85% full. From 80% on, the bar also gets the class `full`, which makes it green.

## Checks

- A click checks the pallet, and a second click takes the check away :: (() => { const p = document.querySelector('#pallet'); const b = document.querySelector('#check'); const was = p.classList.contains('checked'); b.click(); const mid = p.classList.contains('checked'); b.click(); return mid === !was && p.classList.contains('checked') === was; })()
- The text of that button follows :: (() => { const p = document.querySelector('#pallet'); const b = document.querySelector('#check'); if (p.classList.contains('checked')) b.click(); const off = b.textContent.trim() === 'Mark as checked'; b.click(); const on = p.classList.contains('checked') && b.textContent.trim() === 'Undo check'; b.click(); return off && on && b.textContent.trim() === 'Mark as checked'; })()
- Show details shows the paragraph, and hides it again :: (() => { const d = document.querySelector('#details'); const b = document.querySelector('#toggle'); if (!d.classList.contains('hidden')) b.click(); const start = d.classList.contains('hidden') && getComputedStyle(d).display === 'none'; b.click(); const open = !d.classList.contains('hidden') && getComputedStyle(d).display !== 'none'; b.click(); return start && open && d.classList.contains('hidden'); })()
- The text of that button follows too :: (() => { const d = document.querySelector('#details'); const b = document.querySelector('#toggle'); if (!d.classList.contains('hidden')) b.click(); b.click(); const open = !d.classList.contains('hidden') && b.textContent.trim() === 'Hide details'; b.click(); return open && b.textContent.trim() === 'Show details'; })()
- The bar is 85% wide and green :: (() => { const bar = document.querySelector('#bar'); return typeof percent === 'number' && percent === 85 && bar.style.width === '85%' && bar.classList.contains('full') && /percent\s*>=\s*80/.test(source()); })()

## Twist answer

```js file=script.js
const pallet = document.querySelector("#pallet");
const checkButton = document.querySelector("#check");

checkButton.addEventListener("click", function () {
  pallet.classList.toggle("checked");
  if (pallet.classList.contains("checked")) {
    checkButton.textContent = "Undo check";
  } else {
    checkButton.textContent = "Mark as checked";
  }
});

const details = document.querySelector("#details");
const toggleButton = document.querySelector("#toggle");

toggleButton.addEventListener("click", function () {
  details.classList.toggle("hidden");
  if (details.classList.contains("hidden")) {
    toggleButton.textContent = "Show details";
  } else {
    toggleButton.textContent = "Hide details";
  }
});

const bar = document.querySelector("#bar");
const percent = 85;
bar.style.width = `${percent}%`;
if (percent >= 80) {
  bar.classList.add("full");
}
```

## What changed

- `classList.toggle` One word for "add it or remove it". It is made for buttons that switch something on and off.
- `classList.contains` Asks the element. The class is the memory here: you do not need an extra variable to know if the pallet is checked.
- `details.classList.toggle("hidden")` Showing and hiding is the same trick. The class `hidden` has one rule: `display: none`. You will use this in every project.
- The four tools of `classList`: `add`, `remove`, `toggle`, `contains`.

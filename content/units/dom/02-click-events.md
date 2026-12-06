---
title: "Click events"
minutes: 20
open: script.js
---

A page that changes by itself is not very useful. A page must do something when **you** do something. Each thing a user does is called an **event**. The most common event is a click.

## Answer

```html file=index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Truck 12</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <h1>Truck 12</h1>
    <p class="big">Pallets on the truck: <span id="count">0</span></p>

    <button id="load">Load a pallet</button>
    <button id="unload" class="quiet">Take one off</button>
    <button id="reset" class="quiet">Start over</button>

    <p id="note" class="note"></p>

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

.big {
  font-size: 1.25rem;
}

#count {
  font-weight: bold;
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

.note {
  min-height: 1.5em;
  font-weight: bold;
  color: #b42318;
}
```

```js file=script.js
const loadButton = document.querySelector("#load");
const count = document.querySelector("#count");
let pallets = 0;

loadButton.addEventListener("click", function () {
  pallets = pallets + 1;
  count.textContent = pallets;
});
```

## Starter

```html file=index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Truck 12</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <h1>Truck 12</h1>
    <p class="big">Pallets on the truck: <span id="count">0</span></p>

    <button id="load">Load a pallet</button>
    <button id="unload" class="quiet">Take one off</button>
    <button id="reset" class="quiet">Start over</button>

    <p id="note" class="note"></p>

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

.big {
  font-size: 1.25rem;
}

#count {
  font-weight: bold;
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

.note {
  min-height: 1.5em;
  font-weight: bold;
  color: #b42318;
}
```

## Explanation

When your script is typed, click **Load a pallet** in the result a few times. The other two buttons do nothing yet. They are for the twist.

- `let pallets = 0;` The number of pallets lives in a variable. It is `let`, because it changes.
- `loadButton.addEventListener("click", function () { … });` This line says: **when this button is clicked, run this function.** It has two parts between the round brackets.
- `"click"` The name of the event to wait for.
- `function () { … }` A function without a name. You do not call it yourself. You hand it to the button, and the browser calls it every time the click happens. A function that you hand over like this is called a **listener**.
- `pallets = pallets + 1;` Inside the listener. First step: change the data.
- `count.textContent = pallets;` Second step: show the data in the page.

Read the script from top to bottom. The first four lines run one time, when the page loads. The two lines inside the function do not run then. They wait. Click five times and they run five times.

Remember the two steps inside the listener: **change the data, then show it.** The variable holds the truth, and the page shows it. Do not use the page as your memory: reading the number back from the text of the page works for a small counter, and gets messy fast.

## Twist

1. **Take one off** takes one pallet off. The count never goes below 0.
2. **Start over** sets the count to 0.
3. A truck holds 26 pallets. With 26 or more on it, the paragraph `#note` says `The truck is full.` With fewer, it is empty.
4. Three listeners now show the same things. Write one function `show()` that puts the count and the note in the page, and call it in all three.

## Checks

- Load a pallet adds one :: (() => { const c = document.querySelector('#count'); const before = Number(c.textContent); document.querySelector('#load').click(); return Number(c.textContent) === before + 1; })()
- Take one off takes one off, but never below 0 :: (() => { const c = document.querySelector('#count'); const un = document.querySelector('#unload'); document.querySelector('#load').click(); const n = Number(c.textContent); un.click(); if (Number(c.textContent) !== n - 1) return false; for (let i = 0; i < n + 3; i++) un.click(); return c.textContent.trim() === '0'; })()
- Start over sets the count to 0 :: (() => { const c = document.querySelector('#count'); document.querySelector('#load').click(); document.querySelector('#load').click(); const up = Number(c.textContent) >= 2; document.querySelector('#reset').click(); return up && c.textContent.trim() === '0'; })()
- With 26 pallets the note says that the truck is full, and with 25 it is empty again :: (() => { const note = document.querySelector('#note'); document.querySelector('#reset').click(); for (let i = 0; i < 26; i++) document.querySelector('#load').click(); const full = note.textContent.trim() === 'The truck is full.'; document.querySelector('#unload').click(); const gone = note.textContent.trim() === ''; document.querySelector('#reset').click(); return full && gone; })()
- One function show() puts the count and the note in the page :: typeof show === 'function' && (source().match(/\bshow\(\)/g) || []).length >= 4

## Twist answer

```js file=script.js
const loadButton = document.querySelector("#load");
const unloadButton = document.querySelector("#unload");
const resetButton = document.querySelector("#reset");
const count = document.querySelector("#count");
const note = document.querySelector("#note");
let pallets = 0;

function show() {
  count.textContent = pallets;
  if (pallets >= 26) {
    note.textContent = "The truck is full.";
  } else {
    note.textContent = "";
  }
}

loadButton.addEventListener("click", function () {
  pallets = pallets + 1;
  show();
});

unloadButton.addEventListener("click", function () {
  if (pallets > 0) {
    pallets = pallets - 1;
  }
  show();
});

resetButton.addEventListener("click", function () {
  pallets = 0;
  show();
});
```

## What changed

- Every button has its own listener. Each one changes `pallets` in its own way.
- `if (pallets > 0)` The guard for the minimum. Without it, three clicks on **Take one off** give -3 pallets.
- `function show()` The second step, in one place. It looks at `pallets` and writes everything the page must say. The listeners no longer touch the page themselves.
- This is the shape of almost every page with buttons: **listeners change the data, one function shows the data.** When the truck gets a new rule tomorrow, you change `show()` and nothing else.
- The boxes above pressed your buttons to test them. They did that in a copy of your page that you do not see, so your own count did not move.

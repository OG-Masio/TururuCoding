---
title: "Render a list from an array"
minutes: 25
open: script.js
---

In the last lesson the list in the page was the only place that knew the pallets. That breaks down fast: what is the total number of cases? Which pallets are small? The page cannot tell you. The strong way is the other way around: **the data lives in an array, and one function draws the page from it.**

## Answer

```html file=index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Dock 4</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <h1>Dock 4: pallets</h1>

    <button id="add">Add soda</button>
    <button id="clear" class="quiet">Clear the dock</button>

    <ul id="list"></ul>
    <p id="total" class="total"></p>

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

#list {
  max-width: 320px;
  margin: 16px 0 8px;
  padding: 0;
  list-style: none;
}

#list li {
  margin-bottom: 8px;
  padding: 10px 12px;
  border: 2px solid #9aa5b1;
  border-radius: 8px;
  background: white;
}

#list li.small {
  border-color: #c2410c;
  background: #ffedd5;
}

.total {
  font-weight: bold;
}
```

```js file=script.js
const pallets = [
  { product: "Water", cases: 48 },
  { product: "Juice", cases: 20 },
];

const list = document.querySelector("#list");

function render() {
  list.innerHTML = "";
  for (const pallet of pallets) {
    const item = document.createElement("li");
    item.textContent = `${pallet.product}: ${pallet.cases} cases`;
    list.append(item);
  }
}

render();

document.querySelector("#add").addEventListener("click", function () {
  pallets.push({ product: "Soda", cases: 36 });
  render();
});
```

## Starter

```html file=index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Dock 4</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <h1>Dock 4: pallets</h1>

    <button id="add">Add soda</button>
    <button id="clear" class="quiet">Clear the dock</button>

    <ul id="list"></ul>
    <p id="total" class="total"></p>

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

#list {
  max-width: 320px;
  margin: 16px 0 8px;
  padding: 0;
  list-style: none;
}

#list li {
  margin-bottom: 8px;
  padding: 10px 12px;
  border: 2px solid #9aa5b1;
  border-radius: 8px;
  background: white;
}

#list li.small {
  border-color: #c2410c;
  background: #ffedd5;
}

.total {
  font-weight: bold;
}
```

## Explanation

- `const pallets = [ … ];` The data: an array of objects, as in lesson 12 of unit 4. This array is the truth. The page only shows it.
- `function render() { … }` To **render** is to draw the page from the data. This function draws the whole list, every time it is called.
- `list.innerHTML = "";` First it empties the list. `innerHTML` is everything inside the element, as HTML text. An empty text means: nothing inside. Lesson 5 warned about `innerHTML` with text from a user. Emptying an element with it is safe, because nothing goes in.
- `for (const pallet of pallets) { … }` Then it makes one item for every object: make it, fill it, put it in the list. The three steps of lesson 5, inside the loop of unit 4.
- `render();` The first call, when the page loads. Without it the list stays empty until the first click.
- `document.querySelector("#add").addEventListener( … )` You can find an element and give it a listener in one line, when you do not need the element again.
- Inside the listener there are two lines, and they are always the same two: **change the data** (`pallets.push`), then **call `render()`**.

The listener does not make an `<li>`. It does not know how the list looks. It changes the array and asks for a new drawing.

Throwing the whole list away to add one item looks wasteful. For lists of tens or hundreds of items it does not matter: the browser is very fast at this. And you get something big back: the page can never show something different from the data, because it is always drawn from the data.

This idea carries far. React, which you learn in a later track, is built on it: you change the data, and the page is drawn again.

## Twist

1. `render()` also writes the total under the list, in `#total`: `Total: 68 cases`.
2. **Clear the dock** empties the array and renders. An array is emptied with `pallets.length = 0;`. When there are no pallets, the list shows one item with the text `No pallets on the dock.`
3. A pallet with fewer than 30 cases gets the class `small`. The CSS file makes it orange.

## Checks

- render() draws one item for every pallet in the array :: (() => { pallets.length = 0; pallets.push({ product: 'Tea', cases: 12 }, { product: 'Milk', cases: 40 }); render(); const li = document.querySelectorAll('#list li'); return li.length === 2 && li[0].textContent.trim() === 'Tea: 12 cases' && li[1].textContent.trim() === 'Milk: 40 cases'; })()
- It writes the total under the list :: (() => { pallets.length = 0; pallets.push({ product: 'Tea', cases: 12 }, { product: 'Milk', cases: 40 }); render(); return document.querySelector('#total').textContent.trim() === 'Total: 52 cases'; })()
- Pallets with fewer than 30 cases get the class small :: (() => { pallets.length = 0; pallets.push({ product: 'Tea', cases: 12 }, { product: 'Milk', cases: 40 }, { product: 'Rice', cases: 30 }); render(); const li = document.querySelectorAll('#list li'); return li.length === 3 && li[0].classList.contains('small') && !li[1].classList.contains('small') && !li[2].classList.contains('small'); })()
- Add soda changes the array, and the page follows :: (() => { pallets.length = 0; render(); document.querySelector('#add').click(); document.querySelector('#add').click(); const li = document.querySelectorAll('#list li'); return pallets.length === 2 && pallets[1].product === 'Soda' && li.length === 2 && li[1].textContent.trim() === 'Soda: 36 cases'; })()
- Clear the dock empties the array, and the page says that the dock is empty :: (() => { document.querySelector('#add').click(); const had = pallets.length > 0; document.querySelector('#clear').click(); const li = document.querySelectorAll('#list li'); return had && pallets.length === 0 && li.length === 1 && li[0].textContent.trim() === 'No pallets on the dock.' && document.querySelector('#total').textContent.trim() === 'Total: 0 cases'; })()

## Twist answer

```js file=script.js
const pallets = [
  { product: "Water", cases: 48 },
  { product: "Juice", cases: 20 },
];

const list = document.querySelector("#list");
const total = document.querySelector("#total");

function render() {
  list.innerHTML = "";
  let cases = 0;

  for (const pallet of pallets) {
    const item = document.createElement("li");
    item.textContent = `${pallet.product}: ${pallet.cases} cases`;
    if (pallet.cases < 30) {
      item.classList.add("small");
    }
    list.append(item);
    cases = cases + pallet.cases;
  }

  if (pallets.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "No pallets on the dock.";
    list.append(empty);
  }

  total.textContent = `Total: ${cases} cases`;
}

render();

document.querySelector("#add").addEventListener("click", function () {
  pallets.push({ product: "Soda", cases: 36 });
  render();
});

document.querySelector("#clear").addEventListener("click", function () {
  pallets.length = 0;
  render();
});
```

## What changed

- Everything new is inside `render()`: the total, the orange class, the line for an empty dock. The two listeners are two lines each.
- `cases = cases + pallet.cases;` The adding-up loop of unit 4. The total is worked out from the array, at the moment of drawing. There is no second variable for it that could be wrong.
- `if (pallets.length === 0)` What the page shows when there is nothing to show is called an **empty state**. A good page always has one. An empty white space looks broken.
- `pallets.length = 0;` Empties an array that is a `const`. You cannot give a `const` a new array, but you can change what is in it.
- The boxes above tested your `render()` with their own pallets: tea, milk and rice. A function that draws from the array passes. A function that knows only water and juice does not.

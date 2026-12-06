---
title: "Create and remove elements"
minutes: 25
open: script.js
---

Until now every element was in the HTML file from the start. A real page grows: a new message in a chat, a new row in a list. Your script can make elements that are not in the HTML at all, and take elements away.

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

    <button id="add">Add a pallet</button>
    <p>On the dock: <span id="count">0</span></p>

    <ul id="list"></ul>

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

#count {
  font-weight: bold;
}

#list {
  max-width: 320px;
  margin: 0;
  padding: 0;
  list-style: none;
}

#list li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  padding: 10px 12px;
  border: 2px solid #9aa5b1;
  border-radius: 8px;
  background: white;
}

#list li button {
  padding: 4px 10px;
  background: #d9e2ec;
  color: #1f2933;
  font-size: 0.9rem;
}
```

```js file=script.js
const list = document.querySelector("#list");
const addButton = document.querySelector("#add");
let number = 1;

addButton.addEventListener("click", function () {
  const item = document.createElement("li");
  item.textContent = `Pallet ${number}`;
  list.append(item);
  number = number + 1;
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

    <button id="add">Add a pallet</button>
    <p>On the dock: <span id="count">0</span></p>

    <ul id="list"></ul>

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

#count {
  font-weight: bold;
}

#list {
  max-width: 320px;
  margin: 0;
  padding: 0;
  list-style: none;
}

#list li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  padding: 10px 12px;
  border: 2px solid #9aa5b1;
  border-radius: 8px;
  background: white;
}

#list li button {
  padding: 4px 10px;
  background: #d9e2ec;
  color: #1f2933;
  font-size: 0.9rem;
}
```

## Explanation

The list in the HTML file is empty: `<ul id="list"></ul>`. Every click makes a new item. Making an element takes three steps.

- `document.createElement("li")` **Make it.** This makes a new `<li>` element. The name of the tag goes between the quotes, without the angle brackets. The new element exists now, but it is not in the page yet. You cannot see it.
- `item.textContent = …` **Fill it.** A new element is a normal element. You can set its text, its classes, its styles.
- `list.append(item);` **Put it in the page.** `append` puts the element inside the list, after everything that is in it already. Now you see it.
- `number = number + 1;` The next pallet gets the next number.

The CSS file has rules for `#list li`. They apply to the new items too. CSS does not care where an element comes from.

Why not write HTML as text and put that in the page? You can: every element has a property `innerHTML` for it. But text that a user typed could then be read as HTML, and that is how sites get hacked. With `createElement` and `textContent`, text always stays text. Make that your habit.

## Twist

1. Every new item gets a button with the text `Remove`. A click on it takes its own item out of the list. An element can remove itself from the page: `item.remove();`
2. The number after "On the dock:" follows the list. Write a function `showCount()` that puts the number of items in `#count`, and call it after every add and every remove. `list.children.length` gives the number of items.
3. A new pallet goes to the **top** of the list. `prepend` works like `append`, but at the start.

## Checks

- Add a pallet puts a new item at the top of the list :: (() => { const list = document.querySelector('#list'); const add = document.querySelector('#add'); add.click(); const n = list.children.length; const first = list.firstElementChild; add.click(); return list.children.length === n + 1 && list.firstElementChild !== first && list.children[1] === first && /^Pallet \d+/.test(list.firstElementChild.textContent.trim()); })()
- Every item has a Remove button :: (() => { const list = document.querySelector('#list'); document.querySelector('#add').click(); return list.children.length > 0 && [...list.children].every((li) => { const b = li.querySelector('button'); return b && b.textContent.trim() === 'Remove'; }); })()
- Remove takes its own item away, and no other :: (() => { const list = document.querySelector('#list'); const add = document.querySelector('#add'); add.click(); add.click(); add.click(); const n = list.children.length; const second = list.children[1]; const b = second.querySelector('button'); if (!b) return false; b.click(); return list.children.length === n - 1 && !list.contains(second); })()
- The count follows the list, after adding and after removing :: (() => { const list = document.querySelector('#list'); const c = document.querySelector('#count'); document.querySelector('#add').click(); const a = Number(c.textContent) === list.children.length && list.children.length > 0; [...list.querySelectorAll('button')].forEach((b) => b.click()); return a && typeof showCount === 'function' && list.children.length === 0 && c.textContent.trim() === '0'; })()

## Twist answer

```js file=script.js
const list = document.querySelector("#list");
const addButton = document.querySelector("#add");
const count = document.querySelector("#count");
let number = 1;

function showCount() {
  count.textContent = list.children.length;
}

addButton.addEventListener("click", function () {
  const item = document.createElement("li");
  item.textContent = `Pallet ${number}`;

  const removeButton = document.createElement("button");
  removeButton.textContent = "Remove";
  removeButton.addEventListener("click", function () {
    item.remove();
    showCount();
  });

  item.append(removeButton);
  list.prepend(item);
  number = number + 1;
  showCount();
});
```

## What changed

- `document.createElement("button")` A second new element, made inside the listener. Every pallet gets its own button.
- `item.append(removeButton);` You can put an element inside an element that is not in the page yet. Build the whole item first, then put it in the list with one line.
- `removeButton.addEventListener("click", function () { item.remove(); … });` The listener is made inside the click of **Add**. It uses `item`: the constant of that same click. So every Remove button knows its own item, also when the list has fifty of them. A function remembers the variables of the place where it was made.
- `list.children.length` Here the page itself is the memory: the script counts what is in the list. That is fine for a list this simple. The next lesson shows the stronger way, where the data lives in an array.

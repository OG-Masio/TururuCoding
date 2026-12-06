---
title: "Quick check: JavaScript in the page"
open: script.js
---

Unit 5 connects JavaScript to a page: finding elements, listening to clicks and keys, reading fields, and making and removing elements. If you already do these things, this one task shows it. The answer is right below, like always.

## Task

Your editor has the page of a packing list, with its CSS. The page does nothing yet. Write `script.js`.

1. A click on **Add** puts the text of the field in the list, as a new item at the end. After that the field is empty.
2. The key Enter in the field does the same as the button.
3. An empty field adds nothing. A field with only spaces counts as empty, and spaces around a word are cut off.
4. Every item has a button with the text `Remove`. It takes away its own item.
5. The line `#count` always shows the number of items: `Items: 3`.
6. **Clear all** empties the list.

## Starter

```html file=index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Packing list</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <h1>Packing list</h1>

    <input id="item" type="text" placeholder="Tape" aria-label="New item">
    <button id="add">Add</button>
    <button id="clear" class="quiet">Clear all</button>

    <p id="count" class="note">Items: 0</p>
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

button.quiet {
  background: #d9e2ec;
  color: #1f2933;
}

input {
  width: 100%;
  max-width: 220px;
  padding: 8px 10px;
  border: 2px solid #9aa5b1;
  border-radius: 8px;
  font-size: 1rem;
}

.note {
  color: #52606d;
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
  padding: 8px 12px;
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

## Checks

- Add puts the typed text in the list and empties the field :: (() => { const i = document.querySelector('#item'); const list = document.querySelector('#list'); const n = list.children.length; i.value = '  Tape '; document.querySelector('#add').click(); const li = list.lastElementChild; return list.children.length === n + 1 && li.firstChild.textContent.trim() === 'Tape' && i.value === ''; })()
- Enter in the field does the same :: (() => { const i = document.querySelector('#item'); const list = document.querySelector('#list'); const n = list.children.length; i.value = 'Labels'; i.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); return list.children.length === n + 1 && list.lastElementChild.firstChild.textContent.trim() === 'Labels' && i.value === ''; })()
- An empty field, or one with only spaces, adds nothing :: (() => { const i = document.querySelector('#item'); const list = document.querySelector('#list'); i.value = 'Gloves'; document.querySelector('#add').click(); const n = list.children.length; i.value = ''; document.querySelector('#add').click(); i.value = '   '; i.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); return n > 0 && list.children.length === n; })()
- Every item has a Remove button that takes away its own item :: (() => { const i = document.querySelector('#item'); const list = document.querySelector('#list'); const add = (t) => { i.value = t; document.querySelector('#add').click(); }; add('one'); add('two'); add('three'); const n = list.children.length; if (n < 3) return false; const middle = list.children[n - 2]; const b = middle.querySelector('button'); if (!b || b.textContent.trim() !== 'Remove') return false; b.click(); return list.children.length === n - 1 && list.children[n - 2].firstChild.textContent.trim() === 'three' && list.children[n - 3].firstChild.textContent.trim() === 'one'; })()
- The line with the number of items follows every change :: (() => { const i = document.querySelector('#item'); const list = document.querySelector('#list'); const c = document.querySelector('#count'); i.value = 'Wrap'; document.querySelector('#add').click(); const a = list.children.length > 0 && c.textContent.trim() === 'Items: ' + list.children.length; list.lastElementChild.querySelector('button').click(); return a && c.textContent.trim() === 'Items: ' + list.children.length; })()
- Clear all empties the list :: (() => { const i = document.querySelector('#item'); const list = document.querySelector('#list'); i.value = 'Knife'; document.querySelector('#add').click(); const had = list.children.length > 0; document.querySelector('#clear').click(); return had && list.children.length === 0 && document.querySelector('#count').textContent.trim() === 'Items: 0'; })()

## Answer

```html file=index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Packing list</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <h1>Packing list</h1>

    <input id="item" type="text" placeholder="Tape" aria-label="New item">
    <button id="add">Add</button>
    <button id="clear" class="quiet">Clear all</button>

    <p id="count" class="note">Items: 0</p>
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

button.quiet {
  background: #d9e2ec;
  color: #1f2933;
}

input {
  width: 100%;
  max-width: 220px;
  padding: 8px 10px;
  border: 2px solid #9aa5b1;
  border-radius: 8px;
  font-size: 1rem;
}

.note {
  color: #52606d;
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
  padding: 8px 12px;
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
const items = [];

const input = document.querySelector("#item");
const list = document.querySelector("#list");
const count = document.querySelector("#count");

function render() {
  list.innerHTML = "";
  for (const text of items) {
    const row = document.createElement("li");
    row.textContent = text;

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.addEventListener("click", function () {
      items.splice(items.indexOf(text), 1);
      render();
    });

    row.append(removeButton);
    list.append(row);
  }
  count.textContent = `Items: ${items.length}`;
}

function addItem() {
  const text = input.value.trim();
  if (text === "") {
    return;
  }
  items.push(text);
  input.value = "";
  render();
}

document.querySelector("#add").addEventListener("click", addItem);

input.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addItem();
  }
});

document.querySelector("#clear").addEventListener("click", function () {
  items.length = 0;
  render();
});

render();
```

## Explanation

Each part of the task is one or two lessons of this unit.

- **The data.** The items live in an array, and `render()` draws the whole list from it (lesson 6). Every change is the same two steps: change the array, call `render()`.
- **Finding elements.** `document.querySelector` with an id selector (lesson 1).
- **Making elements.** `createElement`, `textContent`, `append` (lesson 5). The Remove button is made inside the loop, so each button knows its own text.
- **Removing.** `items.indexOf(text)` gives the place of the item in the array. `items.splice(place, 1)` takes one item out at that place. The project of this unit explains `splice` step by step.
- **Reading the field.** `input.value.trim()`, and `return` when it is empty (lessons 3 and 7).
- **Two ways in, one function.** The click and the Enter key both call `addItem` (lessons 2 and 8). The button gets the function itself. The key listener looks at `event.key` first.
- **The count.** It is written in `render()`, from `items.length`. So it can never be wrong after an add, a remove or a clear.

Your script may look different and still pass. For example, you can add and remove the `<li>` elements directly, without an array, as in lesson 5. The checks only look at what the page does.

Did you write most of this without looking? Then go on to the project, or to unit 6. If some parts were new, the lessons named behind each part teach them.

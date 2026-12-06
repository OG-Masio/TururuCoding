---
title: "Save data in the browser: localStorage"
minutes: 25
open: script.js
---

Everything your scripts kept so far was in variables. Variables are gone when the page loads again: the count is 0 again, the list is empty again. The browser has a small place where a page can keep data that **stays**: `localStorage`.

## Answer

```html file=index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Shift counter</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <h1>Shift counter</h1>
    <p class="big">Pallets loaded this shift: <span id="count">0</span></p>

    <button id="load">Load a pallet</button>
    <button id="reset" class="quiet">New shift</button>

    <h2>Notes for the next shift</h2>
    <input id="note" type="text" placeholder="Door 3 sticks">
    <button id="add">Add note</button>
    <ul id="notes"></ul>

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

h2 {
  margin: 32px 0 8px;
  font-size: 1.125rem;
}

.big {
  font-size: 1.25rem;
}

#count {
  font-weight: bold;
}

input {
  width: 100%;
  max-width: 220px;
  padding: 8px 10px;
  border: 2px solid #9aa5b1;
  border-radius: 8px;
  font-size: 1rem;
}

#notes {
  max-width: 320px;
  padding-left: 20px;
}

#notes li {
  margin-bottom: 4px;
}
```

```js file=script.js
const count = document.querySelector("#count");
let loaded = Number(localStorage.getItem("loaded"));
count.textContent = loaded;

document.querySelector("#load").addEventListener("click", function () {
  loaded = loaded + 1;
  count.textContent = loaded;
  localStorage.setItem("loaded", loaded);
});
```

## Starter

```html file=index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Shift counter</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <h1>Shift counter</h1>
    <p class="big">Pallets loaded this shift: <span id="count">0</span></p>

    <button id="load">Load a pallet</button>
    <button id="reset" class="quiet">New shift</button>

    <h2>Notes for the next shift</h2>
    <input id="note" type="text" placeholder="Door 3 sticks">
    <button id="add">Add note</button>
    <ul id="notes"></ul>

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

h2 {
  margin: 32px 0 8px;
  font-size: 1.125rem;
}

.big {
  font-size: 1.25rem;
}

#count {
  font-weight: bold;
}

input {
  width: 100%;
  max-width: 220px;
  padding: 8px 10px;
  border: 2px solid #9aa5b1;
  border-radius: 8px;
  font-size: 1rem;
}

#notes {
  max-width: 320px;
  padding-left: 20px;
}

#notes li {
  margin-bottom: 4px;
}
```

## Explanation

Load a few pallets in the result. Then press **Reload** in the bar above the result. That loads the page again, like the F5 key does for a real page. The number is still there.

- `localStorage` A small store that the browser keeps for a site. It holds pairs: a name, and a value. It is there on every page, you do not have to make it.
- `localStorage.setItem("loaded", loaded);` **Save.** The first value is the name you pick, the second is the value to keep. If the name exists already, the old value is replaced.
- `localStorage.getItem("loaded")` **Read.** It gives the value that was saved under that name.
- The value is **always text**. You save the number 5, and you get back `"5"`. That is why `Number( )` is around the reading, like with the `value` of a field in lesson 3.
- The very first time, nothing is saved yet. Then `getItem` gives `null`, and `Number(null)` is 0. So the first visit starts at 0 with no extra code.
- `count.textContent = loaded;` Right after reading, the script shows the number. Without this line the page would say 0 until the first click, while the variable holds 5.

The order inside the listener is the two steps of lesson 2, plus one: change the data, show it, **save it**.

What you should know about `localStorage`:

- The data stays when you close the tab or switch the computer off.
- It belongs to one site, in one browser, on one device. Your phone does not have it. Another browser on the same computer does not have it.
- Other sites cannot read it. On this site, every lesson has its own store for its result page.
- The user can look into it and can empty it. Never put a password or anything secret in it.

## Twist

1. **New shift** sets the count to 0, shows it, and takes the saved number away with `localStorage.removeItem("loaded");`
2. The notes. Keep them in an array `notes`. **Add note** adds the text of the field to the array, empties the field, and draws the list with a function `render()`. An empty field adds nothing.
3. Save the array. `localStorage` only keeps text, so the array must become text first: `JSON.stringify(notes)` does that. Save it under the name `notes`, every time the array changes.
4. Read the array back when the script starts. `JSON.parse(text)` turns the saved text into an array again. The first time there is nothing saved: then `notes` starts as an empty array. Call `render()` once at the start.
5. **New shift** also empties the notes: the array, the page and the store.

## Checks

- Load a pallet saves the count :: (() => { const c = document.querySelector('#count'); document.querySelector('#load').click(); return Number(c.textContent) >= 1 && localStorage.getItem('loaded') === c.textContent.trim(); })()
- New shift sets the count to 0 and takes the saved number away :: (() => { const c = document.querySelector('#count'); document.querySelector('#load').click(); const up = Number(c.textContent) >= 1; document.querySelector('#reset').click(); return up && c.textContent.trim() === '0' && localStorage.getItem('loaded') === null; })()
- Add note puts the note in the array, in the page and in the store :: (() => { const i = document.querySelector('#note'); i.value = 'Door 3 sticks'; document.querySelector('#add').click(); let saved; try { saved = JSON.parse(localStorage.getItem('notes')); } catch (e) { return false; } const li = document.querySelectorAll('#notes li'); return Array.isArray(notes) && notes[notes.length - 1] === 'Door 3 sticks' && Array.isArray(saved) && saved.length === notes.length && saved[saved.length - 1] === 'Door 3 sticks' && li.length === notes.length && li[li.length - 1].textContent.trim() === 'Door 3 sticks' && i.value === ''; })()
- An empty field adds no note :: (() => { const i = document.querySelector('#note'); i.value = 'x'; document.querySelector('#add').click(); const n = document.querySelectorAll('#notes li').length; i.value = ''; document.querySelector('#add').click(); return n > 0 && document.querySelectorAll('#notes li').length === n; })()
- render() draws the notes that are in the array :: (() => { if (typeof render !== 'function' || !Array.isArray(notes)) return false; const keep = notes.slice(); notes.length = 0; notes.push('a', 'b', 'c'); render(); const li = document.querySelectorAll('#notes li'); const ok = li.length === 3 && li[1].textContent.trim() === 'b'; notes.length = 0; keep.forEach((n) => notes.push(n)); render(); return ok; })()
- When the script starts, it reads the saved notes :: /JSON\.parse\(/.test(source()) && /getItem\(\s*["'`]notes["'`]\s*\)/.test(source()) && /JSON\.stringify\(\s*notes\s*\)/.test(source())
- New shift empties the notes too: the array, the page and the store :: (() => { const i = document.querySelector('#note'); i.value = 'y'; document.querySelector('#add').click(); const had = document.querySelectorAll('#notes li').length > 0; document.querySelector('#reset').click(); return had && Array.isArray(notes) && notes.length === 0 && document.querySelectorAll('#notes li').length === 0 && localStorage.getItem('notes') === null; })()

## Twist answer

```js file=script.js
const count = document.querySelector("#count");
let loaded = Number(localStorage.getItem("loaded"));
count.textContent = loaded;

document.querySelector("#load").addEventListener("click", function () {
  loaded = loaded + 1;
  count.textContent = loaded;
  localStorage.setItem("loaded", loaded);
});

const noteInput = document.querySelector("#note");
const list = document.querySelector("#notes");
const saved = localStorage.getItem("notes");
const notes = saved ? JSON.parse(saved) : [];

function render() {
  list.innerHTML = "";
  for (const note of notes) {
    const item = document.createElement("li");
    item.textContent = note;
    list.append(item);
  }
}

render();

document.querySelector("#add").addEventListener("click", function () {
  const text = noteInput.value.trim();
  if (text === "") {
    return;
  }
  notes.push(text);
  localStorage.setItem("notes", JSON.stringify(notes));
  render();
  noteInput.value = "";
});

document.querySelector("#reset").addEventListener("click", function () {
  loaded = 0;
  count.textContent = loaded;
  localStorage.removeItem("loaded");

  notes.length = 0;
  localStorage.removeItem("notes");
  render();
});
```

## What changed

- `JSON.stringify(notes)` Turns an array or an object into one line of text: `["Door 3 sticks","Truck 12 is late"]`. This way of writing data as text is called **JSON**. It looks almost like the JavaScript you type yourself.
- `JSON.parse(saved)` The way back: from that text to a real array.
- `const notes = saved ? JSON.parse(saved) : [];` A short `if` for a value. Read it as a question: is there something saved? Then parse it. If not, start with an empty array. `null` counts as "no" here.
- The pattern for data that must stay has three places, and you now have all three: **read it at the start, save it after every change, and draw the page from it.**
- Add two notes and press **Reload**. Then press **New shift** and press **Reload** again.
- The boxes above tested in their own copy of your page. That copy has its own, empty store, so your saved notes were not touched.

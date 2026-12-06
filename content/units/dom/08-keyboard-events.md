---
title: "Keyboard and other events"
minutes: 20
open: script.js
---

A click and a submit are two events out of many. A key going down is an event. A checkbox being ticked is an event. They all work the same way: `addEventListener`, the name of the event, and a function. The event object tells you the details.

## Answer

```html file=index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Scan station</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <h1>Scan station</h1>

    <label for="scan">Scan or type a code, then press Enter</label>
    <input id="scan" type="text" placeholder="P-0412">

    <label class="tick"><input id="urgent" type="checkbox"> Urgent truck</label>

    <p id="count" class="note">Scanned: 0</p>
    <ul id="codes"></ul>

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

#scan {
  display: block;
  width: 100%;
  max-width: 260px;
  margin-bottom: 12px;
  padding: 8px 10px;
  border: 2px solid #9aa5b1;
  border-radius: 8px;
  font-size: 1rem;
}

.tick {
  font-weight: normal;
}

.note {
  color: #52606d;
}

#codes {
  max-width: 320px;
  margin: 0;
  padding: 0;
  list-style: none;
}

#codes li {
  margin-bottom: 8px;
  padding: 8px 12px;
  border: 2px solid #9aa5b1;
  border-radius: 8px;
  background: white;
  font-family: monospace;
}

#codes.urgent li {
  border-color: #b42318;
  background: #fee4e2;
}
```

```js file=script.js
const scanInput = document.querySelector("#scan");
const codes = document.querySelector("#codes");

scanInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    const item = document.createElement("li");
    item.textContent = scanInput.value;
    codes.append(item);
    scanInput.value = "";
  }
});
```

## Starter

```html file=index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Scan station</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <h1>Scan station</h1>

    <label for="scan">Scan or type a code, then press Enter</label>
    <input id="scan" type="text" placeholder="P-0412">

    <label class="tick"><input id="urgent" type="checkbox"> Urgent truck</label>

    <p id="count" class="note">Scanned: 0</p>
    <ul id="codes"></ul>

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

#scan {
  display: block;
  width: 100%;
  max-width: 260px;
  margin-bottom: 12px;
  padding: 8px 10px;
  border: 2px solid #9aa5b1;
  border-radius: 8px;
  font-size: 1rem;
}

.tick {
  font-weight: normal;
}

.note {
  color: #52606d;
}

#codes {
  max-width: 320px;
  margin: 0;
  padding: 0;
  list-style: none;
}

#codes li {
  margin-bottom: 8px;
  padding: 8px 12px;
  border: 2px solid #9aa5b1;
  border-radius: 8px;
  background: white;
  font-family: monospace;
}

#codes.urgent li {
  border-color: #b42318;
  background: #fee4e2;
}
```

## Explanation

Click in the field of the result, type a code and press Enter. A handheld scanner in a warehouse does exactly this: it types the code very fast and then sends Enter. To the page, a scanner is a keyboard.

- `"keydown"` This event happens every time a key goes down while the field has the cursor. Every key: letters, numbers, Enter, the arrows.
- `function (event) {` The event object again. For a `keydown` it knows which key it was.
- `event.key` The name of the key, as text. A letter key gives the letter: `"a"`. Other keys have a name: `"Enter"`, `"Escape"`, `"ArrowUp"`, `"Backspace"`.
- `if (event.key === "Enter")` The listener runs for every key, and does something for one key only. The capital letter matters: `"enter"` never matches.
- `scanInput.value = "";` You can write the `value` of a field, not only read it. Here it empties the field for the next code.

How do you find the name of a key? Ask the event. Put `console.log(event.key);` as the first line of the listener and press some keys. The console shows the names.

Three events for fields, so you can pick the right one:

| Event | When it happens | Use it for |
| --- | --- | --- |
| `input` | The content of the field changed | Following what is typed, live |
| `keydown` | A key went down | One special key: Enter, Escape, an arrow |
| `change` | The user is done with the field, or ticked a box | Checkboxes and menus |

## Twist

1. Enter in an empty field adds nothing. A field with only spaces counts as empty.
2. The key `Escape` empties the field, and adds nothing.
3. The checkbox **Urgent truck**: when it is ticked, the list `#codes` gets the class `urgent`. When the tick goes away, the class goes away. A checkbox has the event `change`, and its property `checked` is `true` or `false`.
4. The line `#count` follows the list: `Scanned: 3`.

## Checks

- Enter adds the code to the list and empties the field :: (() => { const s = document.querySelector('#scan'); const list = document.querySelector('#codes'); const n = list.children.length; s.value = 'P-0412'; s.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); return list.children.length === n + 1 && list.lastElementChild.textContent.trim() === 'P-0412' && s.value === ''; })()
- Enter in an empty field adds nothing :: (() => { const s = document.querySelector('#scan'); const list = document.querySelector('#codes'); const key = (k) => s.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true })); s.value = 'P-1'; key('Enter'); const n = list.children.length; s.value = ''; key('Enter'); s.value = '   '; key('Enter'); return n > 0 && list.children.length === n; })()
- Escape empties the field and adds nothing :: (() => { const s = document.querySelector('#scan'); const list = document.querySelector('#codes'); const n = list.children.length; s.value = 'P-99'; s.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); return s.value === '' && list.children.length === n && /Escape/.test(source()); })()
- The checkbox switches the class urgent on the list :: (() => { const box = document.querySelector('#urgent'); const list = document.querySelector('#codes'); const set = (v) => { box.checked = v; box.dispatchEvent(new Event('change', { bubbles: true })); }; set(true); const on = list.classList.contains('urgent'); set(false); return on && !list.classList.contains('urgent'); })()
- The line with the number of codes follows the list :: (() => { const s = document.querySelector('#scan'); s.value = 'P-7'; s.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); const n = document.querySelector('#codes').children.length; return n > 0 && document.querySelector('#count').textContent.trim() === 'Scanned: ' + n; })()

## Twist answer

```js file=script.js
const scanInput = document.querySelector("#scan");
const codes = document.querySelector("#codes");
const count = document.querySelector("#count");
const urgentBox = document.querySelector("#urgent");

scanInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    const code = scanInput.value.trim();
    if (code === "") {
      return;
    }
    const item = document.createElement("li");
    item.textContent = code;
    codes.append(item);
    count.textContent = `Scanned: ${codes.children.length}`;
    scanInput.value = "";
  }

  if (event.key === "Escape") {
    scanInput.value = "";
  }
});

urgentBox.addEventListener("change", function () {
  if (urgentBox.checked) {
    codes.classList.add("urgent");
  } else {
    codes.classList.remove("urgent");
  }
});
```

## What changed

- One listener, two keys. Each `if` looks at `event.key` and handles its own key. Every other key goes through both and nothing happens.
- `urgentBox.checked` A checkbox has no useful `value`. Its question is yes or no, and the answer is in `checked`.
- `"change"` For a checkbox this event happens at the moment the tick changes. Mouse or space bar, it does not matter.
- `codes.classList.add("urgent")` The class goes on the list, and the CSS rule `#codes.urgent li` colors every item in it. One class on the parent, and all children change.
- The pattern is the same for every event in the browser. There are events for the mouse moving, for scrolling, for a window that changes size. You do not need to learn the list. When you need one, search for its name. The way to use it stays the same.

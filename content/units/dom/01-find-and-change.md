---
title: "Find an element and change its text"
minutes: 20
open: script.js
---

In unit 4 your code only talked to the console. Now it starts to change the page. Every change has the same two steps: **find** an element, then **change** something about it.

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
    <h1>Dock 4</h1>
    <p id="message">Waiting for a truck.</p>
    <p>Pallets loaded: <span id="count">0</span></p>
    <p class="note">No driver yet.</p>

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

#count {
  font-weight: bold;
}

.note {
  color: #52606d;
}
```

```js file=script.js
const message = document.querySelector("#message");
message.textContent = "Truck 12 is at the door.";

const count = document.querySelector("#count");
const loaded = 18;
count.textContent = loaded;

console.log(message.textContent);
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
    <h1>Dock 4</h1>
    <p id="message">Waiting for a truck.</p>
    <p>Pallets loaded: <span id="count">0</span></p>
    <p class="note">No driver yet.</p>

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

#count {
  font-weight: bold;
}

.note {
  color: #52606d;
}
```

## Explanation

Your editor now has three files. The HTML and the CSS are ready. You type in `script.js`.

Look at the result while you type. The HTML file says "Waiting for a truck." The page says something else, because your script changed it.

- `document` The page, as a thing your code can talk to. When the browser reads the HTML, it makes one object for every tag. `document` is the way in to all of them.
- `document.querySelector("#message")` **Find.** It looks for the first element that matches the selector between the quotes. The selectors are the ones you know from CSS: `#message` for an id, `.note` for a class, `h1` for a tag.
- `const message = …` What `querySelector` finds is an **element**: an object, like the objects in unit 4. You keep it in a constant, so you can use it again.
- `message.textContent = "Truck 12 is at the door.";` **Change.** `textContent` is a property of the element: the text inside it. Give it a new value and the page shows the new text at once.
- `count.textContent = loaded;` The new text can come from a variable. The number 18 becomes the text "18".
- `console.log(message.textContent);` You can read the property too. The console under the result shows the text that is in the page now.

Two things to know.

**The HTML file does not change.** Your script changes the page that the browser has in its memory. Load the page again, and it starts from the HTML file again. Then the script runs again.

**The script tag is at the end of the body.** The browser reads a page from top to bottom. When it gets to `<script src="script.js">`, the elements above it exist already. A script at the top of the page would run too early and find nothing.

When `querySelector` finds nothing, it gives `null`. The next line then stops with a red line in the console:

`Uncaught TypeError: Cannot set properties of null (setting 'textContent')`

You know this kind of error from lesson 13 of unit 4: the thing in front of the dot is not what you think. Here it almost always means that the selector has a typing mistake. `"message"` without the `#` looks for a tag with the name `<message>`.

## Twist

1. Change the big title to `Dock 7`. Find it with the selector `h1`.
2. The paragraph with the class `note` must say `Driver: Sam`.
3. Make the count say `18 of 24`. Put the 24 in a second constant, `capacity`, and build the text with a template literal.

## Checks

- The title says Dock 7, and the script finds it with the selector h1 :: document.querySelector('h1').textContent.trim() === 'Dock 7' && /querySelector\(\s*["'`]h1["'`]\s*\)/.test(source())
- The note names the driver, found by its class :: document.querySelector('.note').textContent.trim() === 'Driver: Sam' && /querySelector\(\s*["'`]\.note["'`]\s*\)/.test(source())
- capacity is a constant with the value 24 :: typeof capacity === 'number' && capacity === 24
- The count says 18 of 24 :: document.querySelector('#count').textContent.trim() === '18 of 24' && /\$\{\s*capacity\s*\}/.test(source())

## Twist answer

```js file=script.js
const title = document.querySelector("h1");
title.textContent = "Dock 7";

const message = document.querySelector("#message");
message.textContent = "Truck 12 is at the door.";

const count = document.querySelector("#count");
const loaded = 18;
const capacity = 24;
count.textContent = `${loaded} of ${capacity}`;

const note = document.querySelector(".note");
note.textContent = "Driver: Sam";

console.log(message.textContent);
```

## What changed

- `document.querySelector("h1")` A selector with only a tag name. There is one `h1` in the page, so there is no doubt which element you get. With more than one match, `querySelector` gives the first.
- `document.querySelector(".note")` A class selector, with the dot. Forget the dot and you get `null`.
- `` `${loaded} of ${capacity}` `` The template literal from unit 4. Any text you can build, you can put in the page.
- Every change is the same two steps: find, then change. The next lessons add the question **when**: after a click, while somebody types, when a form is sent.

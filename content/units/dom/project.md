---
title: To-do list that remembers
minutes: 90
open: script.js
---

This is the project of unit 5: a list of tasks for a shift. You can add a task, tick it off and delete it, and the list is still there after you close the tab. It is small, and it has everything a real app has: data, a function that draws the data, listeners that change the data, and a place where the data stays.

First you copy it, step by step. Then you twist it into your own.

## Result

```html file=index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Shift tasks</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <main class="app">
      <h1>Shift tasks</h1>

      <form id="new-task">
        <input id="task-text" type="text" placeholder="Check dock 4" aria-label="New task">
        <button type="submit">Add</button>
      </form>
      <p id="error" class="error"></p>

      <ul id="tasks"></ul>

      <p id="summary" class="summary"></p>
      <button id="clear-done" class="quiet">Remove finished tasks</button>
    </main>

    <script src="script.js"></script>
  </body>
</html>
```

```css file=style.css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 24px 16px;
  font-family: Arial, sans-serif;
  color: #1f2933;
  background: #e4e7eb;
}

.app {
  max-width: 420px;
  margin: 0 auto;
  padding: 24px;
  border-radius: 12px;
  background: white;
}

h1 {
  margin: 0 0 16px;
  font-size: 1.5rem;
}

form {
  display: flex;
  gap: 8px;
}

#task-text {
  flex-grow: 1;
  min-width: 0;
  padding: 10px 12px;
  border: 2px solid #9aa5b1;
  border-radius: 8px;
  font-size: 1rem;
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

.error {
  min-height: 1.5em;
  margin: 8px 0;
  font-weight: bold;
  color: #b42318;
}

#tasks {
  margin: 0;
  padding: 0;
  list-style: none;
}

#tasks li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid #d9e2ec;
}

#tasks li span {
  flex-grow: 1;
}

#tasks li span.done {
  color: #7b8794;
  text-decoration: line-through;
}

#tasks li input {
  width: 20px;
  height: 20px;
}

#tasks li button {
  padding: 4px 10px;
  font-size: 0.9rem;
}

.summary {
  color: #52606d;
}
```

```js file=script.js
// The data: every task is an object with a text and a done mark.
const saved = localStorage.getItem("tasks");
const tasks = saved ? JSON.parse(saved) : [];

const form = document.querySelector("#new-task");
const input = document.querySelector("#task-text");
const error = document.querySelector("#error");
const list = document.querySelector("#tasks");
const summary = document.querySelector("#summary");

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render() {
  list.innerHTML = "";
  for (const task of tasks) {
    const item = document.createElement("li");

    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = task.done;
    box.addEventListener("change", function () {
      task.done = box.checked;
      save();
      render();
    });

    const text = document.createElement("span");
    text.textContent = task.text;
    if (task.done) {
      text.classList.add("done");
    }

    const removeButton = document.createElement("button");
    removeButton.textContent = "Delete";
    removeButton.classList.add("quiet");
    removeButton.addEventListener("click", function () {
      tasks.splice(tasks.indexOf(task), 1);
      save();
      render();
    });

    item.append(box, text, removeButton);
    list.append(item);
  }

  const done = tasks.filter((task) => task.done).length;
  if (tasks.length === 0) {
    summary.textContent = "Nothing to do. Add a task.";
  } else {
    summary.textContent = `${done} of ${tasks.length} done`;
  }
}

render();

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const text = input.value.trim();
  if (text === "") {
    error.textContent = "Type a task first.";
    return;
  }

  error.textContent = "";
  tasks.push({ text: text, done: false });
  save();
  render();
  form.reset();
});

document.querySelector("#clear-done").addEventListener("click", function () {
  for (let i = tasks.length - 1; i >= 0; i--) {
    if (tasks[i].done) {
      tasks.splice(i, 1);
    }
  }
  save();
  render();
});
```

## Starter

```html file=index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Shift tasks</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <main class="app">
      <h1>Shift tasks</h1>

      <form id="new-task">
        <input id="task-text" type="text" placeholder="Check dock 4" aria-label="New task">
        <button type="submit">Add</button>
      </form>
      <p id="error" class="error"></p>

      <ul id="tasks"></ul>

      <p id="summary" class="summary"></p>
      <button id="clear-done" class="quiet">Remove finished tasks</button>
    </main>

    <script src="script.js"></script>
  </body>
</html>
```

```css file=style.css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 24px 16px;
  font-family: Arial, sans-serif;
  color: #1f2933;
  background: #e4e7eb;
}

.app {
  max-width: 420px;
  margin: 0 auto;
  padding: 24px;
  border-radius: 12px;
  background: white;
}

h1 {
  margin: 0 0 16px;
  font-size: 1.5rem;
}

form {
  display: flex;
  gap: 8px;
}

#task-text {
  flex-grow: 1;
  min-width: 0;
  padding: 10px 12px;
  border: 2px solid #9aa5b1;
  border-radius: 8px;
  font-size: 1rem;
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

.error {
  min-height: 1.5em;
  margin: 8px 0;
  font-weight: bold;
  color: #b42318;
}

#tasks {
  margin: 0;
  padding: 0;
  list-style: none;
}

#tasks li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid #d9e2ec;
}

#tasks li span {
  flex-grow: 1;
}

#tasks li span.done {
  color: #7b8794;
  text-decoration: line-through;
}

#tasks li input {
  width: 20px;
  height: 20px;
}

#tasks li button {
  padding: 4px 10px;
  font-size: 0.9rem;
}

.summary {
  color: #52606d;
}
```

## Steps

Your editor has the HTML and the CSS. You only type in `script.js`. After every step, try the page in the result before you tick the step.

### Step 1: Read the page

Open `index.html` in your editor and find these five things. Your script will use each of them.

- `<form id="new-task">` A form with one text field, `#task-text`, and a button.
- `<p id="error">` An empty paragraph for a message when something is wrong.
- `<ul id="tasks">` An empty list. Your script fills it.
- `<p id="summary">` An empty paragraph for a line like "2 of 5 done".
- `<button id="clear-done">` A button to remove the finished tasks.

The last line of the body connects your script: `<script src="script.js"></script>`.

### Step 2: The data, and a function that draws it

```js
// The data: every task is an object with a text and a done mark.
const tasks = [
  { text: "Check dock 4", done: false },
  { text: "Count the pallets in aisle 3", done: true },
];

const form = document.querySelector("#new-task");
const input = document.querySelector("#task-text");
const error = document.querySelector("#error");
const list = document.querySelector("#tasks");
const summary = document.querySelector("#summary");

function render() {
  list.innerHTML = "";
  for (const task of tasks) {
    const item = document.createElement("li");

    const text = document.createElement("span");
    text.textContent = task.text;
    if (task.done) {
      text.classList.add("done");
    }

    item.append(text);
    list.append(item);
  }
}

render();
```

- `const tasks = [ … ];` The data comes first. A task has two properties: its `text`, and `done`, which is `true` or `false`. The two tasks here are examples to look at while you build. Step 7 replaces them.
- The five lines with `querySelector` find every element of step 1, one time, at the top. The rest of the script uses these constants.
- `function render()` Draws the whole list from the array, as in lesson 6: empty the list, then one `<li>` for each task.
- `document.createElement("span")` The text of a task gets its own element inside the `<li>`. The next steps put a checkbox in front of it and a button behind it.
- `text.classList.add("done")` A finished task gets the class `done`. The CSS file draws a line through it.
- `render();` The first drawing. The result now shows two tasks, and the second has a line through it.

### Step 3: Add a task with the form

Type this at the end of the file.

```js
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const text = input.value.trim();
  if (text === "") {
    error.textContent = "Type a task first.";
    return;
  }

  error.textContent = "";
  tasks.push({ text: text, done: false });
  render();
  form.reset();
});
```

- This is lesson 7: listen to `submit` on the form, stop the browser from sending it, check what was typed.
- `tasks.push({ text: text, done: false });` A new task is a new object in the array. The first `text` is the name of the property. The second `text` is your constant with what the user typed. A new task is never done yet.
- `render();` Change the data, then draw. The listener makes no `<li>` itself.
- Type a task in the result and press Enter. Then send the form with an empty field.

### Step 4: A checkbox for every task

This step changes `render()`. Inside the loop, under the line `const item = document.createElement("li");`, type:

```js
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = task.done;
    box.addEventListener("change", function () {
      task.done = box.checked;
      render();
    });
```

And change the line `item.append(text);` to:

```js
    item.append(box, text);
```

- `document.createElement("input")` and `box.type = "checkbox"` An input element is a text field until you say which type it is. Attributes of the HTML tag are properties of the element here.
- `box.checked = task.done;` The box shows what the data says. The example task that is done starts with a tick.
- `task.done = box.checked;` The listener goes the other way: the user changed the box, so the data follows. Then `render()` draws the list again, and the line through the text appears or goes away.
- The listener uses `task` and `box`: the ones of its own round of the loop. So every checkbox changes its own task, as the Remove buttons did in lesson 5.
- `item.append(box, text);` `append` takes more than one element. They go in, in this order.

### Step 5: A delete button for every task

Still inside the loop of `render()`. Under the part that makes `text`, type:

```js
    const removeButton = document.createElement("button");
    removeButton.textContent = "Delete";
    removeButton.classList.add("quiet");
    removeButton.addEventListener("click", function () {
      tasks.splice(tasks.indexOf(task), 1);
      render();
    });
```

And change the append line once more:

```js
    item.append(box, text, removeButton);
```

- `tasks.indexOf(task)` Gives the place of this task in the array: 0 for the first, 1 for the second.
- `tasks.splice(place, 1)` New. `splice` takes items out of an array. The first number says where to start, the second says how many. So this line takes out one item: this task.
- The listener does not remove the `<li>` from the page. It removes the task from the data, and `render()` draws a list that does not have it.

### Step 6: The line under the list

At the end of `render()`, after the loop and before the last curly bracket, type:

```js
  const done = tasks.filter((task) => task.done).length;
  if (tasks.length === 0) {
    summary.textContent = "Nothing to do. Add a task.";
  } else {
    summary.textContent = `${done} of ${tasks.length} done`;
  }
```

- `tasks.filter((task) => task.done)` The filter of lesson 12 in unit 4: a new array with only the tasks that are done. `.length` behind it counts them.
- The line is written inside `render()`. So it is right after every change, with no extra work in the listeners.
- The first branch is the empty state. Delete all tasks to see it.

### Step 7: Remember the tasks

Load the result again with **Reload**, in the bar above it. Everything you added is gone, and the two example tasks are back. The data lives in a variable, and variables do not stay. This step saves the array in `localStorage`, as in lesson 9.

First a function that saves. Type it above `function render()`:

```js
function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
```

Then call it in every place where the data changes. There are three: in the listener of the checkbox, in the listener of the delete button, and in the listener of the form. Each time, type `save();` on a new line right above `render();`. For example, the checkbox becomes:

```js
    box.addEventListener("change", function () {
      task.done = box.checked;
      save();
      render();
    });
```

Last, the start of the file. Replace the array with the two example tasks by these two lines:

```js
const saved = localStorage.getItem("tasks");
const tasks = saved ? JSON.parse(saved) : [];
```

- `JSON.stringify(tasks)` The whole array of objects becomes one line of text, and that text is saved.
- `saved ? JSON.parse(saved) : []` If something was saved, turn it into an array again. If not, start with an empty array.
- Every change is now three steps: **change the data, save it, draw it.**
- Add three tasks, tick one, and press **Reload**. They are still there, and the tick too.

### Step 8: Remove the finished tasks

Type this at the end of the file.

```js
document.querySelector("#clear-done").addEventListener("click", function () {
  for (let i = tasks.length - 1; i >= 0; i--) {
    if (tasks[i].done) {
      tasks.splice(i, 1);
    }
  }
  save();
  render();
});
```

- This loop walks through the array **from the end to the start**: `i` begins at the last index and goes down to 0. `i--` means: one less.
- Why backwards? When `splice` takes an item out, every item after it moves one place to the left. A loop that goes forwards would then skip the item that moved into the empty place. Going backwards, the items that move are ones the loop has seen already.
- One `save()` and one `render()` after the loop are enough.

Your page now does everything the finished example does.

## Checks

- The form adds a task to the array and to the page, and empties the field :: (() => { const f = document.querySelector('#new-task'); const i = document.querySelector('#task-text'); const list = document.querySelector('#tasks'); const add = (t) => { i.value = t; f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); }; const n = tasks.length; add('  Sweep aisle 3 '); const t = tasks[tasks.length - 1]; return tasks.length === n + 1 && t.text === 'Sweep aisle 3' && t.done === false && list.children.length === tasks.length && list.lastElementChild.textContent.includes('Sweep aisle 3') && i.value === ''; })()
- The listener keeps the browser from sending the form away :: (() => { const f = document.querySelector('#new-task'); const i = document.querySelector('#task-text'); const list = document.querySelector('#tasks'); const add = (t) => { i.value = t; f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); }; let kept = false; const spy = (e) => { kept = e.defaultPrevented; }; document.addEventListener('submit', spy); add('Call the driver'); document.removeEventListener('submit', spy); return kept; })()
- An empty task is not added, and the message says what to do :: (() => { const f = document.querySelector('#new-task'); const i = document.querySelector('#task-text'); const list = document.querySelector('#tasks'); const add = (t) => { i.value = t; f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); }; const e = document.querySelector('#error'); add('Stack the empty pallets'); const n = tasks.length; const clean = e.textContent.trim() === ''; add('   '); return n > 0 && clean && tasks.length === n && list.children.length === n && e.textContent.trim() === 'Type a task first.'; })()
- Every task has a checkbox, its text and a Delete button :: (() => { const f = document.querySelector('#new-task'); const i = document.querySelector('#task-text'); const list = document.querySelector('#tasks'); const add = (t) => { i.value = t; f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); }; add('Wrap pallet 12'); return list.children.length > 0 && [...list.children].every((li, k) => { const box = li.querySelector('input[type=checkbox]'); const span = li.querySelector('span'); const b = li.querySelector('button'); return box && span && b && span.textContent.trim() === tasks[k].text && box.checked === tasks[k].done && b.textContent.trim() === 'Delete'; }); })()
- A tick marks the task as done: in the array, and with a line through the text :: (() => { const f = document.querySelector('#new-task'); const i = document.querySelector('#task-text'); const list = document.querySelector('#tasks'); const add = (t) => { i.value = t; f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); }; add('Charge the scanner'); const k = tasks.length - 1; const box = list.children[k].querySelector('input[type=checkbox]'); box.checked = true; box.dispatchEvent(new Event('change', { bubbles: true })); const row = list.children[k]; const on = tasks[k].done === true && row.querySelector('input[type=checkbox]').checked && row.querySelector('span').classList.contains('done'); const box2 = row.querySelector('input[type=checkbox]'); box2.checked = false; box2.dispatchEvent(new Event('change', { bubbles: true })); return on && tasks[k].done === false && !list.children[k].querySelector('span').classList.contains('done'); })()
- Delete takes away its own task, and no other :: (() => { const f = document.querySelector('#new-task'); const i = document.querySelector('#task-text'); const list = document.querySelector('#tasks'); const add = (t) => { i.value = t; f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); }; add('first'); add('second'); add('third'); const n = tasks.length; list.children[n - 2].querySelector('button').click(); return tasks.length === n - 1 && tasks[n - 2].text === 'third' && tasks[n - 3].text === 'first' && list.children.length === n - 1; })()
- The line under the list counts the finished tasks :: (() => { const f = document.querySelector('#new-task'); const i = document.querySelector('#task-text'); const list = document.querySelector('#tasks'); const add = (t) => { i.value = t; f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); }; add('Count me'); const k = tasks.length - 1; const box = list.children[k].querySelector('input[type=checkbox]'); box.checked = true; box.dispatchEvent(new Event('change', { bubbles: true })); const done = tasks.filter((t) => t.done).length; return done > 0 && document.querySelector('#summary').textContent.trim() === done + ' of ' + tasks.length + ' done'; })()
- Every change is saved: the store holds the same tasks as the array :: (() => { const f = document.querySelector('#new-task'); const i = document.querySelector('#task-text'); const list = document.querySelector('#tasks'); const add = (t) => { i.value = t; f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); }; const same = () => localStorage.getItem('tasks') === JSON.stringify(tasks); add('Save me'); const a = same(); const k = tasks.length - 1; const box = list.children[k].querySelector('input[type=checkbox]'); box.checked = true; box.dispatchEvent(new Event('change', { bubbles: true })); const b = same() && JSON.parse(localStorage.getItem('tasks'))[k].done === true; list.children[k].querySelector('button').click(); return a && b && same(); })()
- When the script starts, it reads the saved tasks, and the two example tasks are gone :: /JSON\.parse\(/.test(source()) && /getItem\(\s*["'`]tasks["'`]\s*\)/.test(source()) && !/Count the pallets in aisle 3/.test(source())
- Remove finished tasks takes away the ticked tasks, and an empty list says so :: (() => { const f = document.querySelector('#new-task'); const i = document.querySelector('#task-text'); const list = document.querySelector('#tasks'); const add = (t) => { i.value = t; f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); }; add('stay'); add('go'); add('go too'); const n = tasks.length; [n - 2, n - 1].forEach((k) => { const box = list.children[k].querySelector('input[type=checkbox]'); box.checked = true; box.dispatchEvent(new Event('change', { bubbles: true })); }); document.querySelector('#clear-done').click(); const cleared = tasks.every((t) => !t.done) && tasks[tasks.length - 1].text === 'stay' && list.children.length === tasks.length; while (list.querySelector('button')) list.querySelector('button').click(); return cleared && tasks.length === 0 && document.querySelector('#summary').textContent.trim() === 'Nothing to do. Add a task.'; })()

## Make it yours

The list works. Now make it fit how you work. Pick the ideas you like.

1. Change the title, the colors and the texts. It could be a shopping list, or the things to pack for a trip.
2. New tasks go to the top of the list. An array has `unshift` for that: it works like `push`, at the start.
3. Show the finished tasks at the bottom. Draw the list in two rounds: first the tasks that are not done, then the ones that are.
4. Give a task a second property, for example `urgent`. Add a checkbox to the form for it, and a class with a color in the CSS.
5. Ask before deleting. `confirm("Delete this task?")` shows a question with OK and Cancel, and gives `true` or `false`.
6. Count in the title of the tab: `document.title = "3 tasks left";`
7. Add a button that ticks all tasks at once.

The boxes of step 3 test what the list does, not how it looks. Some ideas change what the list does, like the order of the tasks. Then some boxes go empty, and that is fine: it is your list now.

## On your computer

On this site the result page gets its own small store, so your tasks stay between visits. A real page uses the real `localStorage` of your browser. Try it:

1. Press **Download my page as index.html** below, and open the file from your Downloads folder.
2. Add some tasks and tick one.
3. Close the browser. Open the file again. The tasks are still there.
4. Press `F12`, and click the tab **Application** (in Firefox: **Storage**). At the left, open **Local storage**. You see one line with the name `tasks`, and your tasks as JSON text. This is what your script saved.

The store belongs to the address of a page. Move the file to another folder, and the page starts with an empty list, because for the browser it is another page.

---
title: "Timers: countdowns and delays"
minutes: 25
open: script.js
---

Every listener so far waited for the user. Some things must happen by themselves: a clock that counts down, a message that goes away after a moment. For that, the browser has two timers. One runs a function **again and again**. The other runs it **once, later**.

## Answer

```html file=index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Break timer</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <h1>Break timer</h1>
    <p id="display" class="clock">10</p>

    <button id="start">Start</button>
    <button id="stop" class="quiet">Stop</button>
    <button id="reset" class="quiet">Reset</button>

    <p id="message" class="note"></p>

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

.clock {
  margin: 0 0 16px;
  font-size: 3rem;
  font-weight: bold;
}

.note {
  min-height: 1.5em;
  font-weight: bold;
  color: #15803d;
}
```

```js file=script.js
const display = document.querySelector("#display");
let seconds = 10;
let timer = null;

function tick() {
  seconds = seconds - 1;
  display.textContent = seconds;

  if (seconds === 0) {
    clearInterval(timer);
    timer = null;
    display.textContent = "Break is over.";
  }
}

document.querySelector("#start").addEventListener("click", function () {
  timer = setInterval(tick, 1000);
});
```

## Starter

```html file=index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Break timer</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <h1>Break timer</h1>
    <p id="display" class="clock">10</p>

    <button id="start">Start</button>
    <button id="stop" class="quiet">Stop</button>
    <button id="reset" class="quiet">Reset</button>

    <p id="message" class="note"></p>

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

.clock {
  margin: 0 0 16px;
  font-size: 3rem;
  font-weight: bold;
}

.note {
  min-height: 1.5em;
  font-weight: bold;
  color: #15803d;
}
```

## Explanation

Press **Start** in the result and watch.

- `function tick() { … }` One step of the clock: one second less, and show it. Nothing in this function waits. It runs, and it is done.
- `setInterval(tick, 1000)` This starts a timer. It says: run `tick` again and again, with 1000 milliseconds between the runs. 1000 milliseconds is one second.
- `tick` has no round brackets, like the listener in lesson 3. You hand the function to the timer. The timer calls it.
- `timer = setInterval( … )` `setInterval` gives back a number: the ticket of this timer. You keep it, because you need it to stop the timer.
- `clearInterval(timer);` Stops the timer with that ticket. Without this line the clock would go on to -1, -2, -3.
- `timer = null;` The script's own memory: `null` means that no timer is running. The twist needs that.

A timer does not stop the rest of the page. While the clock runs, the buttons still work, and you can still type. The browser calls `tick` in between everything else.

Now press **Reload** in the bar above the result, and then click **Start** three times, fast. The clock runs three times too fast. Every click started a new timer, and all three call `tick`. The answer has a bug, and you fix it in the twist.

## Twist

1. A second click on **Start** must not start a second timer. A timer is running when `timer` is not `null`. In that case, leave the listener with `return`.
2. **Stop** stops the clock where it is. A click on Start goes on from there.
3. **Reset** stops the clock and puts it back to 10.
4. The second kind of timer. When the break is over, the paragraph `#message` says `Back to work!`, and 3 seconds later that message goes away. `setTimeout(function () { … }, 3000);` runs a function one time, after 3000 milliseconds.

## Checks

- tick() takes one second off and shows it :: (() => { if (typeof tick !== 'function') return false; const d = document.querySelector('#display'); const keep = seconds; seconds = 5; tick(); const ok = seconds === 4 && d.textContent.trim() === '4'; seconds = keep; d.textContent = keep; return ok; })()
- Start starts one timer, also when you click it twice :: (() => { const s = document.querySelector('#start'); if (timer !== null) { clearInterval(timer); timer = null; } s.click(); const first = timer; s.click(); const ok = first !== null && timer === first; clearInterval(timer); timer = null; return ok; })()
- Stop stops the clock, and Start goes on from there :: (() => { const d = document.querySelector('#display'); if (timer !== null) { clearInterval(timer); timer = null; } seconds = 7; d.textContent = 7; document.querySelector('#start').click(); const ran = timer !== null; document.querySelector('#stop').click(); const stopped = timer === null && seconds === 7; seconds = 10; d.textContent = 10; return ran && stopped; })()
- Reset stops the clock and puts it back to 10 :: (() => { const d = document.querySelector('#display'); document.querySelector('#start').click(); const ran = timer !== null; seconds = 3; document.querySelector('#reset').click(); return ran && timer === null && seconds === 10 && d.textContent.trim() === '10'; })()
- When the break is over, the message says so, and a second timer takes it away later :: (() => { const d = document.querySelector('#display'); const m = document.querySelector('#message'); if (timer !== null) { clearInterval(timer); timer = null; } seconds = 1; tick(); const ok = d.textContent.trim() === 'Break is over.' && m.textContent.trim() === 'Back to work!' && timer === null && /setTimeout\(/.test(source()) && /3000/.test(source()); seconds = 10; d.textContent = 10; return ok; })()

## Twist answer

```js file=script.js
const display = document.querySelector("#display");
const message = document.querySelector("#message");
let seconds = 10;
let timer = null;

function tick() {
  seconds = seconds - 1;
  display.textContent = seconds;

  if (seconds === 0) {
    clearInterval(timer);
    timer = null;
    display.textContent = "Break is over.";
    message.textContent = "Back to work!";
    setTimeout(function () {
      message.textContent = "";
    }, 3000);
  }
}

document.querySelector("#start").addEventListener("click", function () {
  if (timer !== null) {
    return;
  }
  timer = setInterval(tick, 1000);
});

document.querySelector("#stop").addEventListener("click", function () {
  clearInterval(timer);
  timer = null;
});

document.querySelector("#reset").addEventListener("click", function () {
  clearInterval(timer);
  timer = null;
  seconds = 10;
  display.textContent = seconds;
});
```

## What changed

- `if (timer !== null) { return; }` The guard against the bug. One variable answers the question "is a timer running?", and every place that starts or stops a timer keeps it true.
- `clearInterval(timer); timer = null;` Always these two lines together. Stopping a timer that is not running does no harm, so **Stop** and **Reset** do not need to check first.
- **Stop** does not touch `seconds`. So the next Start goes on with the number that is left. **Reset** is Stop plus two lines.
- `setTimeout(function () { … }, 3000);` Runs the function once, three seconds from now. The script does not stand still for those three seconds. The line is done at once, and the rest of the page goes on.

| Timer | Runs the function | Stop it with |
| --- | --- | --- |
| `setInterval(f, 1000)` | Again and again, every second | `clearInterval(ticket)` |
| `setTimeout(f, 3000)` | One time, after three seconds | `clearTimeout(ticket)` |

That was the last lesson of this unit. You can find and change elements, listen to the user, draw a list from data, check a form, save data and let time do something. The project puts all of it into one page.

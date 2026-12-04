---
title: "Variables: let and const"
minutes: 15
---

A script works with values: a name, a number of boxes, a price. A **variable** is a name you give to a value, so that you can use the value again later and change it in one place.

## Answer

```js file=script.js
const worker = "Sam";
let boxes = 12;

console.log(worker);
console.log(boxes);

boxes = 15;
console.log(boxes);
```

## Starter

```js file=script.js
```

## Explanation

- `const worker = "Sam";` This makes a variable with the name `worker` and puts the text `"Sam"` in it. `const` is short for **constant**: the value can never change.
- `let boxes = 12;` A variable with the name `boxes` and the number `12` in it. `let` means: this value may change later.
- `=` This sign does not mean "is equal to". It means "put the value on the right into the name on the left".
- `console.log(worker);` No quotes around `worker`, so JavaScript does not print the word worker. It looks up what is in the variable and prints `Sam`.
- `boxes = 15;` A new value for `boxes`. There is no `let` in front this time: the variable already exists. You write `let` or `const` only once, when you make the variable.
- `console.log(boxes);` The same line as before prints `15` now. A variable always gives the value it has at that moment.

**Which one do you use?** Use `const`, unless you know the value has to change. Then use `let`. A `const` protects you: if you change it by accident, JavaScript tells you.

**Names.** A name has no spaces. When it has two words, the second word starts with a capital: `firstName`, `boxesPerPallet`. Names are exact: `Boxes` and `boxes` are two different names.

## Twist

1. Make a third variable with the name `shift` and the text `night`. It never changes. Print it.
2. Three more boxes arrive. At the end of the script, write `boxes = boxes + 3;` and print `boxes` again.
3. Try something that is not allowed: at the very end, write `worker = "Ana";`. Read the red line in the console. Then delete that line again.

## Checks

- shift is a constant with the text night :: typeof shift === 'string' && shift === 'night' && /const\s+shift\b/.test(source())
- The script prints the shift :: printed().includes('night')
- boxes ends at 18 :: typeof boxes === 'number' && boxes === 18
- The last line in the console is 18 :: printed().length >= 5 && printed()[printed().length - 1] === '18'
- worker is still Sam :: typeof worker === 'string' && worker === 'Sam'

## Twist answer

```js file=script.js
const worker = "Sam";
let boxes = 12;
const shift = "night";

console.log(worker);
console.log(boxes);
console.log(shift);

boxes = 15;
console.log(boxes);

boxes = boxes + 3;
console.log(boxes);
```

## What changed

- `const shift = "night";` A value that stays the same gets `const`.
- `boxes = boxes + 3;` Read it from right to left. First JavaScript works out the right side: the value of `boxes` now, 15, plus 3. Then it puts the answer, 18, into `boxes`. The old value is gone.
- `worker = "Ana";` gave the red line `Uncaught TypeError: Assignment to constant variable.` **Assignment** is the word for putting a value into a variable. A constant does not allow it. The red line also names the file and the line, so you know where to look.
- A red line stops the script at that place. Lines after it do not run.

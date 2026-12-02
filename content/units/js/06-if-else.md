---
title: "Decisions: if and else"
minutes: 20
---

Until now every line of your script ran, from top to bottom. With `if`, a script can choose: these lines run only when something is true.

## Answer

```js file=script.js
const stock = 40;
const order = 25;

if (stock >= order) {
  console.log("Ship the order.");
} else {
  console.log("Not enough stock.");
}

const left = stock - order;

if (left === 0) {
  console.log("The shelf is empty.");
} else if (left < 20) {
  console.log("Order more soon.");
} else {
  console.log("Stock is fine.");
}
```

## Starter

```js file=script.js
const stock = 40;
const order = 25;
```

## Explanation

- `if (stock >= order) {` Between the round brackets is a question with the answer true or false: a comparison from lesson 5. This is called the **condition**.
- `{ … }` The lines between the curly brackets run only when the condition is true. Together they are called a **block**. The lines inside a block are indented, so you see what belongs together.
- `} else {` The block after `else` runs when the condition is false. Exactly one of the two blocks runs, never both.
- `const left = stock - order;` 40 minus 25: `15` are left on the shelf.
- `} else if (left < 20) {` A second question. It is only asked when the first answer was false. You can write as many `else if` parts as you need.
- JavaScript goes down the list and stops at the **first** condition that is true. Here: is `left` 0? No. Is it less than 20? Yes, so it prints `Order more soon.` and skips the rest.
- The last `else` has no condition. It catches everything that is left over.

An `if` does not need an `else`. Without one, nothing happens when the condition is false:

```js
if (left < 5) {
  console.log("Almost empty!");
}
```

## Twist

1. Change `order` to `40`. Read the console: both decisions give another answer now.
2. Add a third decision at the end of the script. When `order` is greater than `30`, print `Big order.` In every other case, print `Small order.`

## Checks

- order is 40 :: order === 40
- The script ships the order, and says the shelf is empty :: printed()[0] === 'Ship the order.' && printed()[1] === 'The shelf is empty.'
- The third line in the console is Big order. :: printed().length === 3 && printed()[2] === 'Big order.'
- The new decision compares order with 30, and can also say Small order. :: /if\s*\(\s*order\s*>\s*30\s*\)/.test(source()) && /else\s*\{[^}]*Small order\./.test(source())

## Twist answer

```js file=script.js
const stock = 40;
const order = 40;

if (stock >= order) {
  console.log("Ship the order.");
} else {
  console.log("Not enough stock.");
}

const left = stock - order;

if (left === 0) {
  console.log("The shelf is empty.");
} else if (left < 20) {
  console.log("Order more soon.");
} else {
  console.log("Stock is fine.");
}

if (order > 30) {
  console.log("Big order.");
} else {
  console.log("Small order.");
}
```

## What changed

- `const order = 40;` 40 is still enough to ship, because `>=` is also true when the two are equal. And `left` is 0 now, so the first condition of the second decision is true: `The shelf is empty.`
- `if (order > 30) { … } else { … }` Two blocks, and one of them runs. To see the other one, change `order` to 10 for a moment.
- The text `Small order.` is in your code, but not in the console. Code inside a block that does not run is skipped.

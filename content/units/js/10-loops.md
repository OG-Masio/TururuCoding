---
title: "Loops: do it many times"
minutes: 25
---

A list with three products needs three lines to print. A list with three thousand products does not need three thousand lines. A **loop** runs the same block of code again and again: once for every item of a list, or a number of times that you choose.

## Answer

```js file=script.js
const products = ["Water", "Juice", "Soda"];

for (const product of products) {
  console.log(`Count the ${product}.`);
}

const cases = [48, 20, 36];
let total = 0;

for (const amount of cases) {
  total = total + amount;
}

console.log(total);

for (let i = 1; i <= 3; i++) {
  console.log(`Aisle ${i}`);
}
```

## Starter

```js file=script.js
const products = ["Water", "Juice", "Soda"];
const cases = [48, 20, 36];
```

## Explanation

The first loop goes over a list.

- `for (const product of products) {` Read it as: "for every product of the products". The block between the curly brackets runs once for every item of the array.
- `product` In every round, this variable holds the next item: first `Water`, then `Juice`, then `Soda`. You choose the name. The custom is: the list has a name for many things, and the variable has the name for one.
- When the list has no more items, the loop ends, and the script goes on after the closing bracket.

The second loop adds numbers up.

- `let total = 0;` The total starts at zero, **before** the loop. It is a `let`, because it changes.
- `total = total + amount;` Every round adds one number to the total: 48, then 68, then 104.
- `console.log(total);` This line is **after** the loop, so it runs once and prints the end result: `104`. Move it inside the block and you see the total grow.

The third loop counts.

- `for (let i = 1; i <= 3; i++) {` Three parts, with semicolons between them. **Start:** `i` begins at 1. **Condition:** go on as long as `i` is 3 or less. **Step:** `i++` adds 1 to `i` after every round.
- The name `i` is a custom for a counter. The block runs with `i` as 1, 2 and 3. Then `i` becomes 4, the condition is false, and the loop stops.

**A loop that never stops.** If the condition never becomes false, the loop runs for ever. For example when you forget the step `i++`. On this site such a loop is stopped after two seconds, and the console tells you so in a red line. In other places it can freeze the page.

## Twist

1. Add `Tea` to the `products` array at the top. Do not change the loop. Look at the console.
2. Count only the big amounts. Make a variable `big` that starts at 0. In a new loop over `cases`, add 1 to `big` when the amount is more than 30. Print `big` after the loop.
3. Change the last loop so that it prints the aisles 1 to 5.

## Checks

- The first loop also counts the tea, without a new line of code for it :: printed().includes('Count the Tea.') && (source().match(/Count the/g) || []).length === 1
- big counts the amounts above 30: there are 2 :: typeof big === 'number' && big === 2 && printed().includes('2')
- The counting has an if inside a loop :: /for\s*\([^)]*\bof\s+cases\s*\)\s*\{[^}]*if\s*\(/.test(source())
- The last loop prints the aisles 1 to 5 :: printed().includes('Aisle 5') && !printed().includes('Aisle 6') && printed().filter((line) => line.startsWith('Aisle ')).length === 5
- The total is still 104 :: total === 104 && printed().includes('104')

## Twist answer

```js file=script.js
const products = ["Water", "Juice", "Soda", "Tea"];

for (const product of products) {
  console.log(`Count the ${product}.`);
}

const cases = [48, 20, 36];
let total = 0;

for (const amount of cases) {
  total = total + amount;
}

console.log(total);

let big = 0;

for (const amount of cases) {
  if (amount > 30) {
    big = big + 1;
  }
}

console.log(big);

for (let i = 1; i <= 5; i++) {
  console.log(`Aisle ${i}`);
}
```

## What changed

- `"Tea"` in the array, and one more line in the console. The loop did not change. This is the point of a loop: the code stays the same when the data grows.
- `if (amount > 30) { big = big + 1; }` An `if` inside a loop. The question is asked once for every item: 48 is more than 30, 20 is not, 36 is. So `big` ends at `2`.
- Look at the indentation: the `if` is one step in, and the line inside the `if` is two steps in. Every block adds a step.
- `i <= 5` Only the condition changed, and the loop makes two more rounds.

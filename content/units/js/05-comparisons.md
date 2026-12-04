---
title: "True or false: comparisons"
minutes: 15
---

A program has to answer questions all the time. Is there enough stock? Is the order too big? Is the field empty? The answer to such a question is always one of two values: `true` or `false`.

## Answer

```js file=script.js
const stock = 40;
const order = 25;

console.log(stock > order);
console.log(stock < order);
console.log(stock === 40);
console.log(stock !== 40);
console.log(order >= 25);

const enough = stock >= order;
console.log(enough);
console.log(enough && order > 0);
console.log(stock === 0 || order === 0);
console.log(!enough);
```

## Starter

```js file=script.js
const stock = 40;
const order = 25;
```

## Explanation

- `stock > order` A **comparison**. JavaScript reads it as a question, "is stock greater than order?", and gives the answer: `true`.
- `true` and `false` have no quotes. They are not text. They are a kind of value of their own, called a **boolean**.
- `stock === 40` Three equals signs ask "is it equal to?". One equals sign is something else: it puts a value in a variable, as in lesson 2. Mixing them up is the most common mistake of beginners.
- `stock !== 40` The opposite: "is it **not** equal to?".
- `order >= 25` "Greater than **or** equal to". 25 is equal to 25, so this is `true`.
- `const enough = stock >= order;` The answer of a comparison is a value, so you can keep it in a variable. Give it a name that reads like a fact.

| Sign | Question |
| --- | --- |
| `===` | Equal to? |
| `!==` | Not equal to? |
| `>` and `<` | Greater than? Less than? |
| `>=` and `<=` | Greater than or equal to? Less than or equal to? |

You can combine answers:

- `enough && order > 0` `&&` means **and**: `true` only when both sides are true.
- `stock === 0 || order === 0` `||` means **or**: `true` when at least one side is true. Both are false here, so the answer is `false`.
- `!enough` `!` means **not**: it turns true into false, and false into true.

## Twist

1. Make a constant `limit` with the number `100`. Print the answer to "is the order within the limit?": `order <= limit`.
2. Make a constant `canShip` that is true only when there is enough stock **and** the order is within the limit. Print it.
3. A bigger order comes in: change `order` at the top to `60`. Read the console again from top to bottom before you look at the checks.

## Checks

- limit is 100 :: typeof limit === 'number' && limit === 100
- order is now 60 :: order === 60
- With 40 in stock and an order of 60, enough is false :: enough === false
- canShip is built with && and is false now :: canShip === false && /canShip\s*=[^;]*&&/.test(source())
- The script prints two more lines than before :: printed().length === 11 && printed()[10] === 'false'

## Twist answer

```js file=script.js
const stock = 40;
const order = 60;
const limit = 100;

console.log(stock > order);
console.log(stock < order);
console.log(stock === 40);
console.log(stock !== 40);
console.log(order >= 25);

const enough = stock >= order;
console.log(enough);
console.log(enough && order > 0);
console.log(stock === 0 || order === 0);
console.log(!enough);

console.log(order <= limit);

const canShip = enough && order <= limit;
console.log(canShip);
```

## What changed

- `const order = 60;` One number changed, and five of the answers in the console flipped. The code that asks the questions stayed the same. This is what variables are for.
- `order <= limit` 60 is less than 100: `true`.
- `const canShip = enough && order <= limit;` `enough` is false now, because 40 is less than 60. With `&&`, one false side is enough to make the whole answer `false`.
- A variable such as `canShip` is the start of a decision. The next lesson uses it to do one thing or another.

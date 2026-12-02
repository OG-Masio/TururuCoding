---
title: "Quick check: JavaScript"
---

Unit 4 teaches the JavaScript language: variables, decisions, functions, arrays, objects and loops. If you already know these, this one task shows it. The answer is right below, like always.

## Task

Your editor has a list of orders. Write three functions and a few lines that use them. The functions must **return** their answer, not print it.

1. `totalCases(list)` returns the sum of the cases of all orders in the list.
2. `unpaid(list)` returns an array with only the orders that are not paid.
3. `label(order)` returns a text for one order, such as `Corner Bakery: 12 cases`. For an order of 20 cases or more, the text ends with ` (big)`: `Night Market: 40 cases (big)`.
4. Under the functions: print the label of every order with a loop. Then print `Total: 55 cases` and `Not paid: 1`, with both numbers taken from your functions.

## Starter

```js file=script.js
const orders = [
  { customer: "Corner Bakery", cases: 12, paid: true },
  { customer: "City Library", cases: 3, paid: false },
  { customer: "Night Market", cases: 40, paid: true },
];
```

## Checks

- totalCases adds up the cases of any list :: typeof totalCases === 'function' && totalCases(orders) === 55 && totalCases([{ cases: 2 }, { cases: 5 }]) === 7 && totalCases([]) === 0
- unpaid returns only the orders that are not paid :: typeof unpaid === 'function' && unpaid(orders).length === 1 && unpaid(orders)[0].customer === 'City Library' && unpaid([{ paid: true }, { paid: false }, { paid: false }]).length === 2
- label returns the text for a normal order :: typeof label === 'function' && label({ customer: 'A', cases: 19 }) === 'A: 19 cases' && label(orders[0]) === 'Corner Bakery: 12 cases'
- label adds (big) from 20 cases :: typeof label === 'function' && label({ customer: 'B', cases: 20 }) === 'B: 20 cases (big)' && label(orders[2]) === 'Night Market: 40 cases (big)'
- The script prints one label for every order, with a loop :: printed()[0] === 'Corner Bakery: 12 cases' && printed()[1] === 'City Library: 3 cases' && printed()[2] === 'Night Market: 40 cases (big)' && /for\s*\(/.test(source())
- Then it prints the total and the number of unpaid orders :: printed().includes('Total: 55 cases') && printed().includes('Not paid: 1')

## Answer

```js file=script.js
const orders = [
  { customer: "Corner Bakery", cases: 12, paid: true },
  { customer: "City Library", cases: 3, paid: false },
  { customer: "Night Market", cases: 40, paid: true },
];

function totalCases(list) {
  let total = 0;
  for (const order of list) {
    total = total + order.cases;
  }
  return total;
}

function unpaid(list) {
  return list.filter((order) => !order.paid);
}

function label(order) {
  if (order.cases >= 20) {
    return `${order.customer}: ${order.cases} cases (big)`;
  }
  return `${order.customer}: ${order.cases} cases`;
}

for (const order of orders) {
  console.log(label(order));
}

console.log(`Total: ${totalCases(orders)} cases`);
console.log(`Not paid: ${unpaid(orders).length}`);
```

## Explanation

Each part of the task is one or two lessons of this unit.

- **The list.** `orders` is an array of objects (lessons 9, 11 and 12). Every order has three properties: a text, a number, and `true` or `false`.
- **totalCases.** A total that starts at 0, and a loop that adds to it (lesson 10). The function returns the total, and does not print it (lesson 8).
- **unpaid.** `filter` keeps the orders for which the arrow function returns `true` (lesson 12). `!order.paid` is true when `paid` is false (lesson 5).
- **label.** An `if` decides between two texts (lesson 6). Both are template literals (lesson 4). `return` ends the function, so no `else` is needed: the second `return` only runs when the first one did not.
- **The printing.** A loop calls `label` once for every order (lessons 7 and 10). The last two lines put calls in the holes of a template literal.

The checks call your functions with other lists than the one in the editor. A function that only works for these three orders does not pass.

Did you write most of this without looking? Then go on to unit 5. If some parts were new, the lessons named behind each part teach them.

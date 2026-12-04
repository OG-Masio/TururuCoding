---
title: "Arrays of objects"
minutes: 25
---

Real data is almost always a list of things, where every thing has properties: the pallets in a warehouse, the products in a shop, the messages in a chat. In JavaScript that is an array of objects. This lesson puts lessons 9, 10 and 11 together, and adds three tools that work on a whole list at once.

## Answer

```js file=script.js
const pallets = [
  { product: "Water", cases: 48, aisle: 3 },
  { product: "Juice", cases: 20, aisle: 7 },
  { product: "Soda", cases: 36, aisle: 3 },
];

for (const pallet of pallets) {
  console.log(`${pallet.product}: ${pallet.cases} cases`);
}

const inAisle3 = pallets.filter((pallet) => pallet.aisle === 3);
console.log(inAisle3.length);

const names = pallets.map((pallet) => pallet.product);
console.log(names);

const juice = pallets.find((pallet) => pallet.product === "Juice");
console.log(juice.aisle);
```

## Starter

```js file=script.js
const pallets = [
  { product: "Water", cases: 48, aisle: 3 },
  { product: "Juice", cases: 20, aisle: 7 },
  { product: "Soda", cases: 36, aisle: 3 },
];
```

## Explanation

- `const pallets = [ { … }, { … }, { … } ];` An array with three items, and every item is an object. A short object fits on one line.
- `for (const pallet of pallets) {` The loop from lesson 10. In every round, `pallet` is one whole object, so `pallet.product` and `pallet.cases` are its properties.

The next three lines each give a function to the array. The array calls that function once for every item.

- `(pallet) => pallet.aisle === 3` This is a function, written in a short way. It is called an **arrow function**. Before the arrow `=>` is the parameter. After the arrow is what the function returns. It means the same as: `function (pallet) { return pallet.aisle === 3; }`
- `pallets.filter( … )` **filter** gives a new array with only the items for which the function returns `true`. Two pallets are in aisle 3, so `inAisle3.length` is `2`.
- `pallets.map((pallet) => pallet.product)` **map** gives a new array of the same length. Every item is replaced by what the function returns for it. Here: the names of the products.
- `pallets.find( … )` **find** gives the first item for which the function returns `true`. It gives one object, not an array.
- `juice.aisle` `juice` is the object of the juice pallet, so this prints `7`.

| Tool | You get back | Use it to |
| --- | --- | --- |
| `filter` | A shorter array | Keep only the items you want |
| `map` | An array of the same length | Make something new from every item |
| `find` | One item, or `undefined` | Look up one thing |

None of the three changes the `pallets` array. Each of them gives you something new.

## Twist

1. Add a fourth pallet to the array: `Tea`, 12 cases, aisle 7.
2. Work out the total number of cases with a loop, like in lesson 10. Keep it in a variable `total`, and print `Total: 116 cases`.
3. Make a constant `small` with the pallets that have fewer than 30 cases. Then print the product names of those pallets as one array.

## Checks

- There are four pallets, and the last one is the tea :: Array.isArray(pallets) && pallets.length === 4 && pallets[3].product === 'Tea' && pallets[3].cases === 12 && pallets[3].aisle === 7
- total is 116, added up in a loop :: typeof total === 'number' && total === 116 && /total\s*=\s*total\s*\+|total\s*\+=/.test(source())
- The script prints: Total: 116 cases :: printed().includes('Total: 116 cases')
- small holds the two pallets with fewer than 30 cases :: Array.isArray(small) && small.length === 2 && small.every((p) => p.cases < 30) && /\.filter\(/.test(source())
- It prints the names of the small pallets as an array :: printed().includes('[ "Juice", "Tea" ]')

## Twist answer

```js file=script.js
const pallets = [
  { product: "Water", cases: 48, aisle: 3 },
  { product: "Juice", cases: 20, aisle: 7 },
  { product: "Soda", cases: 36, aisle: 3 },
  { product: "Tea", cases: 12, aisle: 7 },
];

for (const pallet of pallets) {
  console.log(`${pallet.product}: ${pallet.cases} cases`);
}

const inAisle3 = pallets.filter((pallet) => pallet.aisle === 3);
console.log(inAisle3.length);

const names = pallets.map((pallet) => pallet.product);
console.log(names);

const juice = pallets.find((pallet) => pallet.product === "Juice");
console.log(juice.aisle);

let total = 0;

for (const pallet of pallets) {
  total = total + pallet.cases;
}

console.log(`Total: ${total} cases`);

const small = pallets.filter((pallet) => pallet.cases < 30);
console.log(small.map((pallet) => pallet.product));
```

## What changed

- One new line in the array, and everything below it follows: the first loop prints four lines, and `names` has four items. You did not touch that code.
- `total = total + pallet.cases;` The adding-up loop from lesson 10. The number now comes from a property of each object.
- `small.map((pallet) => pallet.product)` `small` is an array, so you can call `map` on it. First `filter` picks the pallets, then `map` takes their names. Small steps, one after the other.

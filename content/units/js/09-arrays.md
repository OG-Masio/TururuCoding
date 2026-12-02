---
title: "Arrays: lists of things"
minutes: 20
---

One variable holds one value. But a warehouse has many products, and an order has many lines. An **array** is one variable that holds a whole list of values, in a fixed order.

## Answer

```js file=script.js
const products = ["Water", "Juice", "Soda"];

console.log(products);
console.log(products.length);
console.log(products[0]);
console.log(products[2]);

products.push("Tea");
console.log(products);

products[1] = "Orange juice";
console.log(products.includes("Soda"));
```

## Starter

```js file=script.js
```

## Explanation

- `["Water", "Juice", "Soda"]` An array: square brackets, with the values inside and commas between them. The values are called **items**.
- `console.log(products);` Prints the whole list.
- `products.length` How many items the array has: `3`.
- `products[0]` One item. The number between the square brackets is the place of the item, its **index**. **Counting starts at 0**, so `products[0]` is the first item: `Water`.
- `products[2]` The third item: `Soda`. The last index is always one less than the length.
- `products.push("Tea");` Adds an item at the end. The array now has four items.
- `products[1] = "Orange juice";` Puts a new value at index 1. The old value, `Juice`, is gone.
- `products.includes("Soda")` Asks "is this value in the list?" and gives `true` or `false`.

| Index | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| Item | Water | Orange juice | Soda | Tea |

**const, and still it changes?** `products` is a constant, and you added an item to it. That is allowed. `const` means that the name `products` always points to the same list. What is **in** the list may change. What you cannot do is give the name a whole new list: `products = [];` gives the red line from lesson 2.

An index that does not exist gives `undefined`, not an error: `products[10]`.

## Twist

1. Add `Coffee` at the end of the list.
2. Print the last item. Do not write the number 4: work out the index from the length of the array.
3. Take the last item away again with `products.pop();`. Then print the length.

## Checks

- The script prints Coffee :: printed().includes('Coffee')
- The last item is found with the length, not with a fixed number :: /products\[\s*products\.length\s*-\s*1\s*\]/.test(source())
- After pop, the list has four items again, and Tea is the last :: Array.isArray(products) && products.length === 4 && products[3] === 'Tea' && products[1] === 'Orange juice'
- The last line in the console is 4 :: printed().length >= 8 && printed()[printed().length - 1] === '4'

## Twist answer

```js file=script.js
const products = ["Water", "Juice", "Soda"];

console.log(products);
console.log(products.length);
console.log(products[0]);
console.log(products[2]);

products.push("Tea");
console.log(products);

products[1] = "Orange juice";
console.log(products.includes("Soda"));

products.push("Coffee");
console.log(products[products.length - 1]);

products.pop();
console.log(products.length);
```

## What changed

- `products.push("Coffee");` Five items now, with the indexes 0 to 4.
- `products[products.length - 1]` The length is 5, and 5 minus 1 is 4: the index of the last item. This line stays right when the list grows or shrinks. A fixed number would not.
- `products.pop();` The opposite of `push`: it takes the last item away. `Coffee` is gone, and the length is `4` again.
- `push` and `pop` change the array itself. Compare that with `toUpperCase()` from lesson 4, which gave a copy and left the string alone.

---
title: "Numbers and math"
minutes: 15
---

JavaScript is a good calculator. This lesson uses a question from every warehouse: 250 cases arrive, and 48 cases fit on one pallet. How many pallets is that?

## Answer

```js file=script.js
const cases = 250;
const perPallet = 48;

console.log(cases + 10);
console.log(cases - 10);
console.log(cases * 2);
console.log(cases / perPallet);
console.log(Math.floor(cases / perPallet));
console.log(cases % perPallet);
```

## Starter

```js file=script.js
const cases = 250;
const perPallet = 48;
```

## Explanation

- `const cases = 250;` A number has no quotes. With quotes it would be text, and you cannot do sums with text.
- `cases + 10` and `cases - 10` Plus and minus: `260` and `240`.
- `cases * 2` The star is "times": `500`.
- `cases / perPallet` The slash is "divided by". 250 divided by 48 is `5.208333333333333`. JavaScript writes a decimal point, never a comma.
- `Math.floor(cases / perPallet)` You cannot build 5.2 pallets. `Math.floor` rounds a number **down** to a whole number: `5` full pallets.
- `cases % perPallet` The percent sign gives the **remainder**: what is left after dividing. 5 pallets hold 240 cases, so `10` cases are left over.

`Math` is a toolbox that comes with JavaScript. Three of its tools round a number:

| Code | What it does | With 5.2 | With 5.8 |
| --- | --- | --- | --- |
| `Math.floor(n)` | Rounds down | 5 | 5 |
| `Math.ceil(n)` | Rounds up | 6 | 6 |
| `Math.round(n)` | Rounds to the nearest | 5 | 6 |

**Order.** JavaScript multiplies and divides before it adds and subtracts, like in school: `2 + 3 * 4` is `14`. Use round brackets to change the order: `(2 + 3) * 4` is `20`.

## Twist

1. One case weighs 12.5 pounds. Make a constant `weight` with that number, and print the weight of all cases together.
2. Print how many pallets you need to move **all** the cases, also the pallet that is not full. Use `Math.ceil`.
3. Print `cases / perPallet` with two decimals. Write `.toFixed(2)` behind the sum, with the sum in round brackets.

## Checks

- weight is the number 12.5 :: typeof weight === 'number' && weight === 12.5
- The script prints the total weight: 3125 :: printed().includes('3125')
- It prints 6, the pallets you need for all cases :: printed().includes('6') && /Math\.ceil\(/.test(source())
- It prints 5.21, the division with two decimals :: printed().includes('5.21') && /\.toFixed\(\s*2\s*\)/.test(source())

## Twist answer

```js file=script.js
const cases = 250;
const perPallet = 48;
const weight = 12.5;

console.log(cases + 10);
console.log(cases - 10);
console.log(cases * 2);
console.log(cases / perPallet);
console.log(Math.floor(cases / perPallet));
console.log(cases % perPallet);

console.log(cases * weight);
console.log(Math.ceil(cases / perPallet));
console.log((cases / perPallet).toFixed(2));
```

## What changed

- `cases * weight` 250 times 12.5 is `3125`. Numbers with a decimal point work like whole numbers.
- `Math.ceil(cases / perPallet)` 5.2 rounded **up** is `6`: five full pallets and one that is not full.
- `(cases / perPallet).toFixed(2)` The round brackets make JavaScript do the division first. Then `.toFixed(2)` turns the answer into text with two decimals: `5.21`. Use it when you show a number to a person, for example a price.

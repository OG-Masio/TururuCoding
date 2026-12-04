---
title: "Functions that return values"
minutes: 20
---

The functions of lesson 7 printed something. Most functions do not print: they work something out and **give the answer back**, so that the rest of the script can use it.

## Answer

```js file=script.js
function totalWeight(cases, weightPerCase) {
  return cases * weightPerCase;
}

const water = totalWeight(48, 12.5);
console.log(water);
console.log(totalWeight(20, 8));

function fullPallets(cases, perPallet) {
  return Math.floor(cases / perPallet);
}

console.log(`Full pallets: ${fullPallets(250, 48)}`);
```

## Starter

```js file=script.js
```

## Explanation

- `return cases * weightPerCase;` `return` does two things. It ends the function, and it sends a value back to the place where the function was called.
- `const water = totalWeight(48, 12.5);` JavaScript runs the function with 48 and 12.5. The answer, `600`, comes back and takes the place of the call. So this line becomes `const water = 600;`.
- `console.log(water);` The function did not print anything. This line prints what is in the variable: `600`.
- `console.log(totalWeight(20, 8));` You can also use a call directly, without a variable. JavaScript runs the function first and prints what comes back: `160`.
- `` `Full pallets: ${fullPallets(250, 48)}` `` A call fits in the hole of a template literal too.

**Print or return?** A function that prints can only do that one thing. A function that returns a value is a building block: you can print the answer, keep it, compare it, or give it to another function. Make it a habit: functions work things out and return them, and the printing happens outside.

A function without `return` gives back `undefined`. If you see `undefined` in the console where you expected a number, look for a missing `return`.

## Twist

1. Write a function `looseCases` with the parameters `cases` and `perPallet`. It returns the cases that are left after the full pallets. Lesson 3 has the sign for that: `%`. Print `looseCases(250, 48)`.
2. Write a function `isHeavy` with one parameter, `weight`. It returns `true` when the weight is more than 500, and `false` when it is not. Print `isHeavy(water)`.
3. Print this line. Both numbers must come from calls: `5 pallets and 10 loose cases`

## Checks

- looseCases returns what is left, for any numbers :: typeof looseCases === 'function' && looseCases(250, 48) === 10 && looseCases(100, 30) === 10 && looseCases(96, 48) === 0
- isHeavy returns true above 500, and false at 500 or less :: typeof isHeavy === 'function' && isHeavy(501) === true && isHeavy(500) === false && isHeavy(20) === false
- The script prints 10 and true :: printed().includes('10') && printed().includes('true')
- It prints: 5 pallets and 10 loose cases :: printed().includes('5 pallets and 10 loose cases') && /\$\{\s*fullPallets\(/.test(source()) && /\$\{\s*looseCases\(/.test(source())

## Twist answer

```js file=script.js
function totalWeight(cases, weightPerCase) {
  return cases * weightPerCase;
}

const water = totalWeight(48, 12.5);
console.log(water);
console.log(totalWeight(20, 8));

function fullPallets(cases, perPallet) {
  return Math.floor(cases / perPallet);
}

console.log(`Full pallets: ${fullPallets(250, 48)}`);

function looseCases(cases, perPallet) {
  return cases % perPallet;
}

console.log(looseCases(250, 48));

function isHeavy(weight) {
  return weight > 500;
}

console.log(isHeavy(water));

console.log(`${fullPallets(250, 48)} pallets and ${looseCases(250, 48)} loose cases`);
```

## What changed

- `return cases % perPallet;` One line of work, and a name that says what it means. From now on you write `looseCases(250, 48)` and do not have to remember the percent sign.
- `return weight > 500;` A comparison gives `true` or `false`, and you can return that at once. You do not need an `if` here.
- `isHeavy(water)` The value in `water` came from one function, and goes into another. This is how programs are built: small functions that pass values on.
- The checks of this lesson call your functions with other numbers than the ones you printed. A function must work for every input, not only for the example.

---
title: "Reading errors and fixing bugs"
minutes: 25
starter: broken
---

Every programmer writes bugs, every day. The skill is not to avoid them. The skill is to find them fast. This lesson is the other way around: your editor starts with a script that has three bugs, and the answer is the same script with the bugs fixed.

## Answer

```js file=script.js
const pallets = [
  { product: "Water", cases: 48 },
  { product: "Juice", cases: 20 },
];

function totalCases(list) {
  let total = 0;
  for (const pallet of list) {
    total = total + pallet.cases;
  }
  return total;
}

console.log(totalCases(pallets));
console.log(pallets[1].product);
```

## Starter

```js file=script.js
const pallets = [
  { product: "Water", cases: 48 },
  { product: "Juice", cases: 20 },
];

function totalCases(list) {
  let total = 0;
  for (const pallet of list) {
    total = total + pallet.case;
  }
  return total;
}

console.log(totalCases(palets));
console.log(pallets[2].product);
```

## Explanation

Do not copy the answer this time. Fix the script in your editor, one bug after the other, with the console as your guide. The script should print `68` and `Juice`.

**Bug 1. The console shows a red line:**

`Uncaught ReferenceError: palets is not defined (script.js, line 14)`

- Read a red line in three parts. **The kind of error:** `ReferenceError`. **The message:** `palets is not defined`. **The place:** `script.js, line 14`.
- A **ReferenceError** means: you used a name that JavaScript does not know. Almost always it is a typing mistake. Go to line 14: it says `palets`, with one `l`. The array is called `pallets`. Fix it.
- A red line stops the script. So the console shows one error at a time. Fix the first one, and the next one shows up.

**Bug 2. Now the console shows `NaN`, and a new red line.** Take the `NaN` first.

- `NaN` means "not a number". You get it when you do a sum with something that is not a number. There is **no red line** for it, so you have to search yourself.
- The way to search: print what you are not sure about. Write `console.log(pallet.case);` inside the loop. The console shows `undefined`, twice. So `pallet.case` does not exist. The property is called `cases`. Fix it in the loop, and take your extra `console.log` out again.
- Lesson 11 warned about this: a property that does not exist gives `undefined` and no error.

**Bug 3. The red line that is left:**

`Uncaught TypeError: Cannot read properties of undefined (reading 'product') (script.js, line 15)`

- A **TypeError** means: you tried to do something with a value that cannot do it. Here: reading `.product` from `undefined`.
- So the thing in front of the dot is `undefined`. That is `pallets[2]`. The array has two items, with the indexes 0 and 1. There is no index 2. The juice is at index `1`.

| What you see | What it means | Where to look |
| --- | --- | --- |
| `ReferenceError: x is not defined` | JavaScript does not know the name `x` | A typing mistake in a name, or a missing `const` or `let` |
| `TypeError: Cannot read properties of undefined` | The thing in front of a dot is `undefined` | A wrong index, a wrong property name, a missing `return` |
| `SyntaxError` | The code itself is not complete | A missing bracket or quote. The whole file does not run. |
| `NaN` or `undefined` in the output | No error, but a wrong value | Print the parts with `console.log` until you find the wrong one |

## Twist

Add these lines at the end of your fixed script. They have three new bugs. Fix them until the console shows `Heaviest: Water` and `Light pallets: 1`.

```js
function heaviest(list) {
  let best = list[0];
  for (const pallet of list) {
    if (pallet.cases > best.cases) {
      best = pallet;
    }
  }
  return best;
}

console.log(`Heaviest: ${heaviest(pallets).prodct}`);
const light = pallets.filter((pallet) => pallet.cases < 30;
console.log(`Light pallets: ${light.lenght}`);
```

Start with the red line. When there is no red line left, compare every line of the console with what it should be.

## Checks

- The first part still prints 68 and Juice :: printed()[0] === '68' && printed()[1] === 'Juice'
- The script prints: Heaviest: Water :: printed().includes('Heaviest: Water')
- It prints: Light pallets: 1 :: printed().includes('Light pallets: 1')
- heaviest finds the pallet with the most cases in any list :: typeof heaviest === 'function' && heaviest([{ product: 'A', cases: 1 }, { product: 'B', cases: 9 }, { product: 'C', cases: 4 }]).product === 'B'
- No typing mistakes are left in the property names :: /Light pallets/.test(source()) && !/prodct|lenght|\.case\b/.test(source())

## Twist answer

```js file=script.js
const pallets = [
  { product: "Water", cases: 48 },
  { product: "Juice", cases: 20 },
];

function totalCases(list) {
  let total = 0;
  for (const pallet of list) {
    total = total + pallet.cases;
  }
  return total;
}

console.log(totalCases(pallets));
console.log(pallets[1].product);

function heaviest(list) {
  let best = list[0];
  for (const pallet of list) {
    if (pallet.cases > best.cases) {
      best = pallet;
    }
  }
  return best;
}

console.log(`Heaviest: ${heaviest(pallets).product}`);
const light = pallets.filter((pallet) => pallet.cases < 30);
console.log(`Light pallets: ${light.length}`);
```

## What changed

- **The first thing you saw** was a `SyntaxError`, and the console was empty apart from it. Even `68` was gone. A script with a syntax error does not run at all, not even the good lines above the mistake. The line number pointed at the `filter` line: its round bracket was never closed.
- `heaviest(pallets).product` The console said `Heaviest: undefined`, with no red line. `prodct` was a typing mistake in a property name: the same kind of bug as `pallet.case`.
- `light.length` The same again: `lenght` does not exist, so you got `undefined`. This one is typed wrong by everybody, sooner or later.
- Two of the three bugs gave no error. The console showed a wrong value, and you had to compare it with what you expected. That is why you always look at the output, also when nothing is red.

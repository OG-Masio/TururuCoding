---
title: "Functions: reusable steps"
minutes: 20
---

When you need the same steps in more than one place, you do not write them twice. You give the steps a name, and then you use the name. Steps with a name are called a **function**.

## Answer

```js file=script.js
function greet(worker) {
  console.log(`Good morning, ${worker}.`);
}

greet("Sam");
greet("Ana");

function label(product, cases) {
  console.log(`${product}: ${cases} cases`);
}

label("Water", 48);
label("Juice", 20);
```

## Starter

```js file=script.js
```

## Explanation

- `function greet(worker) {` This line starts a function with the name `greet`. The code between the curly brackets is what the function does.
- Making a function does not run it. If the script stopped after the first three lines, the console would be empty.
- `greet("Sam");` This line runs the function. It is called a **call**: the name, and round brackets behind it.
- `worker` A **parameter**: a variable that only exists inside the function. It gets its value from the call. In the first call it holds `"Sam"`, in the second call `"Ana"`.
- `greet("Ana");` The same steps again, with another value. One function, two lines in the console.
- `function label(product, cases) {` A function can have more than one parameter, with commas between them.
- `label("Water", 48);` The values go into the parameters in the same order: the first value into `product`, the second into `cases`. If you swap them, you get `48: Water cases`.

Why functions?

- You write the steps once. When they must change, you change them in one place.
- A good name says what happens. `label("Water", 48)` is easier to read than the line inside the function.

`console.log` is a function too. Somebody else wrote it, and you call it.

## Twist

1. Greet a third worker: call `greet` with `Lee`.
2. Write a new function `shout` with one parameter, `text`. It prints the text in capital letters, with `!` behind it. Call it with `break time`.
3. `label` gets a third parameter: `aisle`. The line it prints becomes `Water: 48 cases, aisle 3`. Change both calls: water is in aisle 3, juice in aisle 7.

## Checks

- The script also greets Lee :: printed().includes('Good morning, Lee.')
- shout is a function with one parameter :: typeof shout === 'function' && shout.length === 1
- It printed BREAK TIME! :: printed().includes('BREAK TIME!')
- label has three parameters :: typeof label === 'function' && label.length === 3
- The two labels name their aisle :: printed().includes('Water: 48 cases, aisle 3') && printed().includes('Juice: 20 cases, aisle 7')

## Twist answer

```js file=script.js
function greet(worker) {
  console.log(`Good morning, ${worker}.`);
}

greet("Sam");
greet("Ana");
greet("Lee");

function shout(text) {
  console.log(`${text.toUpperCase()}!`);
}

shout("break time");

function label(product, cases, aisle) {
  console.log(`${product}: ${cases} cases, aisle ${aisle}`);
}

label("Water", 48, 3);
label("Juice", 20, 7);
```

## What changed

- `greet("Lee");` A third call costs you one line. The function itself did not change.
- `function shout(text) { … }` A hole in a template literal can hold more than a name: `${text.toUpperCase()}` first makes the capitals, then fills the hole.
- `function label(product, cases, aisle) {` A third parameter in the function, and a third value in every call. They must match: when you forget the value, the line says `aisle undefined`. **Undefined** is what JavaScript calls "no value was given".

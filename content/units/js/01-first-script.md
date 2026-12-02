---
title: "Your first script and the console"
minutes: 15
---

HTML says what is on a page, and CSS says what it looks like. **JavaScript** makes a page do things: count, decide, react. In this unit you learn the language itself, without a page. You write code in your editor, and you read what it prints in the **console** under it.

## Answer

```js file=script.js
console.log("Hello, Sam");
console.log("Today I start JavaScript.");
console.log(2 + 3);
```

## Starter

```js file=script.js
```

## Explanation

- `console.log("Hello, Sam");` This line prints one line of text. `console.log` means "write this in the console". What you want to print goes between the round brackets.
- `"Hello, Sam"` Text goes between quotes. A piece of text is called a **string**. The quotes are not printed: they only show where the text starts and ends.
- `;` A line of code that does one thing is called a **statement**. A semicolon ends it, like a period ends a sentence.
- `console.log(2 + 3);` No quotes here, so this is not text. It is a sum. JavaScript works it out first and prints the answer: `5`. With quotes, `"2 + 3"`, it would print the text 2 + 3.
- The lines run from top to bottom, one after the other. That is why the console shows three lines in the same order.

A file with JavaScript is called a **script**. Its name ends in `.js`.

The **console** is a place where a script can leave messages. Visitors of a website never see it. It is for you, the person who writes the code: to look at values, and to find mistakes. You will use `console.log` in every lesson of this unit.

One more thing you can write in a script:

```js
// This line is a comment. JavaScript skips it.
```

Everything after `//` on a line is a **comment**: a note for people. You can also put `//` in front of a line of code to switch that line off for a moment.

## Twist

1. Add a fourth line that prints `Lesson 1 is done`.
2. Change the third line so that it prints the answer of `7 * 6`. The star means "times".
3. Switch the second line off: write `//` in front of it.

## Checks

- The first line still says Hello, Sam :: printed()[0] === 'Hello, Sam'
- The line about today is switched off with //, and still in the code :: !printed().includes('Today I start JavaScript.') && /\/\/\s*console\.log\("Today I start JavaScript\."\)/.test(source())
- The script prints 42 :: printed()[1] === '42'
- The last line says Lesson 1 is done :: printed().length === 3 && printed()[2] === 'Lesson 1 is done'

## Twist answer

```js file=script.js
console.log("Hello, Sam");
// console.log("Today I start JavaScript.");
console.log(7 * 6);
console.log("Lesson 1 is done");
```

## What changed

- `// console.log("Today I start JavaScript.");` The line is a comment now, so it does not run. The console shows three lines, not four. Take the two slashes away and the line works again.
- `console.log(7 * 6);` JavaScript does the sum and prints `42`. The signs for sums are `+` (plus), `-` (minus), `*` (times) and `/` (divided by).
- `console.log("Lesson 1 is done");` A new line at the end of the script is a new line at the end of the console.

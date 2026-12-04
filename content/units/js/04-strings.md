---
title: "Text: strings and template literals"
minutes: 20
---

Most of what a website shows is text. In JavaScript a piece of text is called a **string**. This lesson shows how to glue strings together, and how to put the value of a variable inside a sentence.

## Answer

```js file=script.js
const firstName = "Sam";
const lastName = "Rivera";
const boxes = 12;

console.log(firstName + " " + lastName);
console.log(`${firstName} moved ${boxes} boxes.`);
console.log(firstName.length);
console.log(lastName.toUpperCase());
```

## Starter

```js file=script.js
const firstName = "Sam";
const lastName = "Rivera";
const boxes = 12;
```

## Explanation

- `"Sam"` A string goes between quotes. Double quotes `"…"` and single quotes `'…'` both work. Start and end with the same kind.
- `firstName + " " + lastName` Between strings, the plus sign glues them together. The middle part, `" "`, is a string with one space in it. Without it you get `SamRivera`.
- `` `${firstName} moved ${boxes} boxes.` `` This is a **template literal**: a string between **backticks**. Inside it, `${ }` is a hole. JavaScript fills the hole with the value of what you write in it. The result is `Sam moved 12 boxes.`
- The backtick is not the single quote. On most keyboards it is the key left of the `1`, at the top left.
- `firstName.length` Every string knows how long it is. `.length` gives the number of characters: `3`.
- `lastName.toUpperCase()` This gives a copy of the string in capital letters: `RIVERA`. The round brackets at the end mean "do it". `lastName` itself does not change.

A template literal is easier to read and to write than a row of plus signs. Compare:

```js
console.log(firstName + " moved " + boxes + " boxes.");
console.log(`${firstName} moved ${boxes} boxes.`);
```

Both print the same line. In the first one it is easy to forget a space.

**Watch out:** `"5" + 5` is not 10. The first 5 has quotes, so it is text, and plus glues: you get the string `55`.

## Twist

1. Make a constant `shift` with the text `night`.
2. Print this line with one template literal: `Sam Rivera works the night shift.`
3. Print the full name in capital letters: `SAM RIVERA`.
4. Print how many letters the last name has.

## Checks

- shift holds the text night :: typeof shift === 'string' && shift === 'night'
- The script prints: Sam Rivera works the night shift. :: printed().includes('Sam Rivera works the night shift.')
- That line is a template literal with shift in a hole :: /`[^`]*\$\{\s*shift\s*\}[^`]*`/.test(source())
- It prints SAM RIVERA :: printed().includes('SAM RIVERA') && /toUpperCase\(\)/.test(source())
- It prints 6, the length of the last name :: printed().includes('6') && /lastName\.length/.test(source())

## Twist answer

```js file=script.js
const firstName = "Sam";
const lastName = "Rivera";
const boxes = 12;
const shift = "night";

console.log(firstName + " " + lastName);
console.log(`${firstName} moved ${boxes} boxes.`);
console.log(firstName.length);
console.log(lastName.toUpperCase());

console.log(`${firstName} ${lastName} works the ${shift} shift.`);
console.log(`${firstName} ${lastName}`.toUpperCase());
console.log(lastName.length);
```

## What changed

- `` `${firstName} ${lastName} works the ${shift} shift.` `` Three holes in one sentence. The spaces and the period are typed where you want them, like in normal text.
- `` `${firstName} ${lastName}`.toUpperCase() `` First the template literal becomes the string `Sam Rivera`. Then `.toUpperCase()` works on that whole string. You can put a dot behind any string, also one you just built.
- `lastName.length` Rivera has `6` letters. `.length` has no round brackets: it is a fact about the string, not something the string does.

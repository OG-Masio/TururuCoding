---
title: "Objects: things with properties"
minutes: 20
---

A pallet is more than one value. It has a product, a number of cases, an aisle. An **object** keeps the facts about one thing together, and gives every fact a name.

## Answer

```js file=script.js
const pallet = {
  product: "Water",
  cases: 48,
  aisle: 3,
  wrapped: false,
};

console.log(pallet.product);
console.log(pallet.cases);

pallet.cases = 40;
pallet.wrapped = true;
console.log(pallet);

pallet.weight = 500;
console.log(`${pallet.product}: ${pallet.weight} lb in aisle ${pallet.aisle}`);
```

## Starter

```js file=script.js
```

## Explanation

- `const pallet = { … };` An object: curly brackets, with a list of facts inside.
- `product: "Water",` One fact is called a **property**. It has a name, a colon, and a value. A comma ends each property. The comma after the last one is allowed, and it makes adding a line later easier.
- The values can be of any kind: text, a number, `true` or `false`.
- `pallet.product` To read a property, write the object, a dot, and the name of the property: `Water`.
- `pallet.cases = 40;` To change a property, put a new value in it, like with a variable.
- `console.log(pallet);` Prints the whole object, with the changes.
- `pallet.weight = 500;` This property did not exist yet. Putting a value in it **adds** it to the object.
- `` `${pallet.product}: ${pallet.weight} lb in aisle ${pallet.aisle}` `` Properties fit in the holes of a template literal, like variables.

**Array or object?**

| | Array | Object |
| --- | --- | --- |
| Holds | A list of things of the same kind | The facts about one thing |
| You get a value with | A number: `products[0]` | A name: `pallet.product` |
| Brackets | Square: `[ ]` | Curly: `{ }` |

A property that does not exist gives `undefined`: `pallet.color`. No red line, so a typing mistake in a property name is easy to miss. Lesson 13 comes back to this.

## Twist

1. Make a second object, `truck`, with three properties: `plate` with the text `TRK 204`, `maxPallets` with the number `26`, and `loaded` with the number `0`.
2. Load three pallets: add 3 to `truck.loaded`. Then print this line, with all three values taken from the object: `TRK 204 carries 3 of 26 pallets.`
3. After that, add a property `driver` with the text `Ana` to the truck, and print the truck.

## Checks

- truck is an object with a plate and a maximum :: typeof truck === 'object' && truck !== null && truck.plate === 'TRK 204' && truck.maxPallets === 26
- The truck starts with 0 pallets in the code, and carries 3 now :: truck.loaded === 3 && /loaded:\s*0\b/.test(source())
- The script prints: TRK 204 carries 3 of 26 pallets. :: printed().includes('TRK 204 carries 3 of 26 pallets.') && /\$\{\s*truck\.loaded\s*\}/.test(source())
- The driver was added after the object was made :: truck.driver === 'Ana' && /truck\.driver\s*=/.test(source())

## Twist answer

```js file=script.js
const pallet = {
  product: "Water",
  cases: 48,
  aisle: 3,
  wrapped: false,
};

console.log(pallet.product);
console.log(pallet.cases);

pallet.cases = 40;
pallet.wrapped = true;
console.log(pallet);

pallet.weight = 500;
console.log(`${pallet.product}: ${pallet.weight} lb in aisle ${pallet.aisle}`);

const truck = {
  plate: "TRK 204",
  maxPallets: 26,
  loaded: 0,
};

truck.loaded = truck.loaded + 3;
console.log(`${truck.plate} carries ${truck.loaded} of ${truck.maxPallets} pallets.`);

truck.driver = "Ana";
console.log(truck);
```

## What changed

- `const truck = { … };` A second object with its own properties. `pallet` and `truck` know nothing about each other.
- `truck.loaded = truck.loaded + 3;` The same pattern as `boxes = boxes + 3` in lesson 2: read the old value, add to it, put the answer back. A property works like a variable that lives inside an object.
- `truck.driver = "Ana";` The object got a fourth property while the script was running. The last line in the console shows all four.

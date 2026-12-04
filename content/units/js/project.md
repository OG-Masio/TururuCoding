---
title: Pallet calculator
minutes: 60
---

A delivery comes in: 250 cases. How many full pallets is that, how many cases are left over, and what does it all weigh? In this project you write a small calculator that answers these questions for any delivery. It is a set of small functions that work together. First you copy it, step by step. Then you twist it into your own.

## Result

```js file=script.js
// The numbers of one delivery. Change them and look at the console.
const cases = 250;
const casesPerLayer = 8;
const layersPerPallet = 6;
const poundsPerCase = 12.5;

function casesPerPallet(perLayer, layers) {
  return perLayer * layers;
}

function fullPallets(count, perPallet) {
  return Math.floor(count / perPallet);
}

function looseCases(count, perPallet) {
  return count % perPallet;
}

function totalWeight(count, poundsEach) {
  return count * poundsEach;
}

function plan(count, perLayer, layers, poundsEach) {
  const perPallet = casesPerPallet(perLayer, layers);
  return {
    pallets: fullPallets(count, perPallet),
    loose: looseCases(count, perPallet),
    weight: totalWeight(count, poundsEach),
  };
}

function report(result) {
  console.log(`Full pallets: ${result.pallets}`);
  if (result.loose === 0) {
    console.log("No loose cases.");
  } else {
    console.log(`Loose cases: ${result.loose}`);
  }
  console.log(`Total weight: ${result.weight} lb`);
}

report(plan(cases, casesPerLayer, layersPerPallet, poundsPerCase));
```

## Starter

```js file=script.js
```

## Steps

### Step 1: The numbers of a delivery

```js
// The numbers of one delivery. Change them and look at the console.
const cases = 250;
const casesPerLayer = 8;
const layersPerPallet = 6;
const poundsPerCase = 12.5;
```

- Four constants with clear names. Everything the calculator needs to know about a delivery is here, at the top, in one place.
- The first line is a comment. It tells the next reader what these numbers are for.
- Nothing is printed yet. The console stays empty until step 7.

### Step 2: How many cases fit on a pallet

```js
function casesPerPallet(perLayer, layers) {
  return perLayer * layers;
}
```

- A pallet is built in layers: 8 cases in a layer, 6 layers high, so 48 cases.
- The function does not use the constants from step 1. It uses its own parameters, `perLayer` and `layers`. So it works for every pallet, not only for this one.
- To test a function while you build, print a call for a moment: `console.log(casesPerPallet(8, 6));` should show `48`. Take the line out again when it works.

### Step 3: Full pallets

```js
function fullPallets(count, perPallet) {
  return Math.floor(count / perPallet);
}
```

- 250 divided by 48 is 5.2. `Math.floor` rounds down: 5 full pallets.
- The parameter is called `count`, not `cases`. A parameter with the same name as a constant at the top would work, but it is confusing to read.

### Step 4: Loose cases

```js
function looseCases(count, perPallet) {
  return count % perPallet;
}
```

- The percent sign gives what is left after dividing: 250 cases are 5 pallets of 48, and 10 cases are left.

### Step 5: The weight

```js
function totalWeight(count, poundsEach) {
  return count * poundsEach;
}
```

- A very small function. It still helps: the name says what the sum means.

### Step 6: One function that makes the whole plan

```js
function plan(count, perLayer, layers, poundsEach) {
  const perPallet = casesPerPallet(perLayer, layers);
  return {
    pallets: fullPallets(count, perPallet),
    loose: looseCases(count, perPallet),
    weight: totalWeight(count, poundsEach),
  };
}
```

- `plan` does no sums itself. It calls the four small functions and puts their answers together.
- `const perPallet = …` A variable made inside a function only exists inside that function. It is used twice here, so it gets a name.
- `return { … };` A function can return an object. That is how a function gives back more than one value: three facts, each with a name.

### Step 7: Print the report

```js
function report(result) {
  console.log(`Full pallets: ${result.pallets}`);
  if (result.loose === 0) {
    console.log("No loose cases.");
  } else {
    console.log(`Loose cases: ${result.loose}`);
  }
  console.log(`Total weight: ${result.weight} lb`);
}

report(plan(cases, casesPerLayer, layersPerPallet, poundsPerCase));
```

- `report` is the only function that prints. It gets the object from `plan` and reads its three properties.
- The `if` picks the right sentence. "Loose cases: 0" would look like a mistake, so a delivery that fits exactly gets its own line.
- The last line starts everything. Read it from the inside out: `plan( … )` runs first, with the four constants from the top. The object it returns goes straight into `report`.
- The console now shows three lines: 5 full pallets, 10 loose cases, 3125 lb.

Change `cases` at the top to `96` and read the console. Then put it back to 250, or leave it: the checks do not look at these numbers.

## Checks

- The four numbers of a delivery are at the top :: typeof cases === 'number' && typeof casesPerLayer === 'number' && typeof layersPerPallet === 'number' && typeof poundsPerCase === 'number'
- casesPerPallet multiplies the layer by the layers :: typeof casesPerPallet === 'function' && casesPerPallet(8, 6) === 48 && casesPerPallet(5, 4) === 20
- fullPallets rounds down :: typeof fullPallets === 'function' && fullPallets(250, 48) === 5 && fullPallets(96, 48) === 2 && fullPallets(10, 48) === 0
- looseCases returns what is left :: typeof looseCases === 'function' && looseCases(250, 48) === 10 && looseCases(96, 48) === 0
- totalWeight multiplies the cases by the weight of one :: typeof totalWeight === 'function' && totalWeight(250, 12.5) === 3125 && totalWeight(4, 2) === 8
- plan returns an object with pallets, loose and weight :: (() => { if (typeof plan !== 'function') return false; const p = plan(100, 5, 4, 2); return !!p && p.pallets === 5 && p.loose === 0 && p.weight === 200 && plan(250, 8, 6, 12.5).loose === 10; })()
- The report prints three lines, the last one with the weight in lb :: printed().length === 3 && printed()[0].startsWith('Full pallets: ') && /^Total weight: [\d.]+ lb$/.test(printed()[2])
- The report has its own sentence for a delivery with no loose cases :: /No loose cases\./.test(source()) && /loose\s*===\s*0/.test(source())

## Make it yours

Change the calculator so that it fits your own work, or goods you know.

1. Change the four numbers at the top to a real delivery. Try one that fits exactly on pallets, and read the second line of the report.
2. Add a function `palletsNeeded` that returns how many pallets you need for all cases, also the one that is not full. `Math.ceil` rounds up. Add a line for it to the plan and to the report.
3. A truck carries 26 pallets. Add a function that returns how many trucks the delivery needs, and print it.
4. Make it work for a whole day. Put three deliveries in an array of objects, each with a `product` and a number of `cases`. Use a loop to print the product name and the report of each one.
5. Add a warning: when the total weight is more than 40,000 lb, the report ends with the line `Too heavy for one truck.`

The checks call your functions with their own numbers, so they keep working while you change the numbers at the top. The check for the report counts three lines. It goes empty when your report gets longer, and that is fine.

## On your computer

A script needs a page to run in. On this site that page is made for you, and you only see the console. The download gives you such a page:

1. Press **Download my page as index.html** below, and open the file from your Downloads folder. You see one line of text. That is the whole page.
2. Press `F12`. A panel opens: the **developer tools** of the browser. Click the tab **Console**. Your three lines are there. This is the real console, the one that every browser has.
3. Open the file in Notepad or VS Code. Your script is at the end of the `body`, between `<script>` and `</script>`. Change a number, save the file, and reload the page with `F5`.

In a real project the script has its own file, like a stylesheet. The page then has this line at the end of its `body`:

```html
<script src="script.js"></script>
```

In unit 5 the script starts to change the page itself, and the report moves from the console to the screen.

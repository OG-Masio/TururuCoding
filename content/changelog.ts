/**
 * Every version of TururuCoding, newest first. The About tab in the Guide shows this list.
 *
 * Rule: every update of the site adds one entry here.
 *   version   "1.3" for new features, "1.2.1" for a fix
 *   date      when it was finished, with the time and the time zone
 *   summary   one or two sentences: what changed
 *   details   the full story, in Markdown: what is new and how to use it
 */

export interface Release {
  version: string;
  /** ISO 8601, for example "2026-11-21T13:30:00-05:00". */
  date: string;
  title: string;
  summary: string;
  details: string;
}

export const releases: Release[] = [
  {
    version: "1.9.1",
    date: "2026-12-08T18:45:00-05:00",
    title: "The empty check boxes are explained and fixed. A second way to finish a lesson.",
    summary: "Chrome 158 has a new word for an old CSS value, and three boxes of one lesson compared words. The boxes now ask the browser how it writes a value. A lesson also has a second button at the end: done, and back to the map.",
    details: `
### The empty boxes: found

- The button **A box looks wrong? Copy a report** from version 1.9 gave the answer with the first report. Its test of the browser said: \`justify-content: flow-end (expected flex-end)\`.
- What happened: Chrome 158 knows two new CSS words, \`flow-start\` and \`flow-end\`. They mean the same as \`flex-start\` and \`flex-end\`. When a page is asked which value an element has, Chrome 158 answers with the new word, also when you typed the old one. Your page looks the same. Only the answer has another word.
- Three boxes in unit 3, lesson 3 compared that answer with the text \`flex-end\` or \`flex-start\`. So they stayed empty with correct code. The box "The hero is a column" does not look at these values, and it was ticked. That is the exact picture of both reports, of December 2 and of December 8.
- No other lesson compares with these two words. That is why only this lesson was hit.

### Why it took three versions

- The test browsers here were Chrome 153 and Chrome 156. They still answer with the old word, so everything passed.
- On December 6 the idea "the browser answers with another word" was written down, and put aside as unlikely. That was wrong.
- Versions 1.8 and 1.9 fixed other weak spots in the boxes. Those were real, and they were not this one.

### The fix

- While the boxes are checked, the site no longer trusts that every browser uses the same word. For a keyword it asks the browser: how do you write \`flex-end\`? Then it compares with that. So a box works with the old word, with the new word, and with a word that a later browser may choose.
- This is for keywords only. Sizes and colors are compared as before.
- Your own code is not touched. A script of yours that asks for a computed value gets what the browser really says.
- Every lesson, quick check and project was run twice: in a browser that answers the old way, and in one that answers like Chrome 158. All pass both times. The lesson checker keeps this second run as an option, for every unit that comes.
- What was **not** possible: a test in Chrome 158 itself. It was not available here. The test used an older Chrome that was made to answer like Chrome 158. The report has two new lines that show it on your own browser: "a check for justify-content: flex-end passes", and the list of values your browser writes with another word.

Keep typing \`flex-end\` in your CSS. Every browser knows it. \`flow-end\` is new, and older browsers do not know it.

### Two ways to finish a lesson

- **Mark lesson done and go to the next** is as before.
- **Mark lesson done and go to the map** is new. It marks the lesson and takes you to the map, for when you want to stop there. The map shows the next lesson at the top, with a **Continue** button.
- The last lesson of a unit has the same two buttons: open the unit project, or go to the map.
`,
  },
  {
    version: "1.9",
    date: "2026-12-06T16:05:00-05:00",
    title: "Unit 5: JavaScript in the page. A result that stays where you scrolled. Boxes that measure right.",
    summary: "Unit 5 is written: 10 lessons, a quick check and a to-do list that remembers. The result no longer jumps to the top or blinks while you type. One real cause of empty check boxes is found and fixed, and a new button makes a report for the cases that are left.",
    details: `
### Unit 5: JavaScript in the page

- 10 lessons: find an element and change it, clicks, reading a field, classes and styles, making and removing elements, drawing a list from an array, forms, keys, saving data, and timers.
- A quick check at the start, and the project: a **to-do list that remembers**. You add tasks, tick them off and delete them, and they are still there after you close the tab.
- In these lessons the editor opens on \`script.js\`, because that is the file you type in. The HTML and the CSS are ready.
- The boxes of this unit **press your buttons and type in your fields** to test them. They do that in a copy of your page that you do not see. Your own page is not touched: your count does not move, and your list stays as you left it.
- \`localStorage\` now works in the result. Every lesson and project has its own small store on this device. It is not sent to your other devices.
- **Reload**, in the bar above the result, loads the result again without a change in the code. It is the F5 key for your page. Use it to see what stays after a reload.
- When a form is sent and your code did not stop it, a yellow note in the result says what the browser would have sent.

### The result while you type

- **It stays where you scrolled to.** Before, every change loaded the result again from the top. To see a change at the bottom of a page, you had to stop typing and scroll down, every time. Now a new version opens at the place you were looking at.
- **It does not blink.** The new version loads behind the one you see, and takes its place when it is ready.
- A half-typed moment can make the page short. The result goes back to your place as soon as the page is long enough again.
- **The Back button of the browser works again in a lesson.** Before, every reload of the result added a step to the browser's history, up to 50. After some typing, Back seemed to do nothing. This was found while looking for the cause below. Typing now adds nothing to the history.
- A page in the result can no longer take the keyboard away from the editor. Its code may move the cursor into one of its own fields only after you clicked or typed in the result yourself.

### Check boxes that stayed empty

The report: in version 1.8 the boxes still stay empty at times.

**What was found, and is fixed.** A box that measures something, such as "24 pixels from the edge", got no tick while the result was not on the screen. A browser does not lay out a frame that it does not show, so every size in such a frame is 0. This happened in two cases:

- in a narrow window, where the lesson text and the editor take turns, while you read the lesson text
- with **Bigger code**, which hides the result

Version 1.8 made this worse than before. It asked for the results again every two seconds, so a box that was ticked lost its tick a moment after the result was hidden. This was confirmed on the published 1.8 site: with correct code, the last box of lesson 3 in unit 3 stayed empty in a narrow window, six times out of six. In version 1.9 the same test gives four ticks.

Two things changed. The checks run in their own copy of the page, and that copy is always laid out, also while the result is hidden. And a page only answers when it has a real layout. A frame that was made a moment ago has none yet: this was measured too.

**What was not found.** The first report, of December 2, showed a wide window with the result on the screen, and three empty boxes, of which two measure nothing. With the result on the screen, version 1.8 answers right in every test that was run, also on the computer where the problem was reported. So the cause above may not be the cause of that report. It is still open.

**For what is left:**

- Under the boxes there is a new line: **A box looks wrong? Copy a report.** It copies a text with the version of the site, the browser, your code, what the boxes show, what the page answers when it is asked at that moment, the error of every check that fails, and a test of the browser with a small known page. Nothing else is in it. Paste it where you report the problem. With it, the next empty box can be explained and not guessed.
- When the result page does not answer at all, the lesson now says so under the boxes. Before, it showed old boxes as if they were new.
- The boxes no longer look at style sheets that do not come from your editor. A browser extension can add its own style sheet to a page, and a check that reads all style sheets would then fail for a reason that has nothing to do with your code.

### Smaller changes

- **Format** keeps the space in \`function () {\`, the way VS Code writes it.
- Every version of the result gets a new frame. An old version can no longer answer for a new one.
`,
  },
  {
    version: "1.8",
    date: "2026-12-02T17:55:00-05:00",
    title: "Unit 4: JavaScript, a console in the place of the result, and check boxes that repair themselves",
    summary: "Unit 4 is written: 13 lessons, a quick check and the project Pallet calculator. Its lessons have no page: you see what your code prints. The check boxes under a twist can no longer stay on an old result.",
    details: `
### Unit 4: JavaScript, make it think

- 13 lessons about the language itself: the console, variables, numbers, text, comparisons, \`if\` and \`else\`, functions, \`return\`, arrays, loops, objects, arrays of objects, and reading errors.
- A quick check at the start, for when you know JavaScript already.
- The unit project is a **Pallet calculator**: you give it the cases of a delivery and how a pallet is built, and it prints the full pallets, the loose cases and the total weight.
- The examples come from a warehouse: cases, pallets, aisles, orders. Weights are in pounds (lb).
- Lesson 13 is the other way around. Your editor starts with a script that is broken on purpose, and you fix it with the console as your guide.

### Lessons with only JavaScript: the console is the result

- These lessons have one file, \`script.js\`, and no page. The area under your code is called **What your code prints**. It shows every line that your code prints with \`console.log\`, in order.
- An error is a red line. It now names the file and the line: \`Uncaught ReferenceError: palets is not defined (script.js, line 14)\`. This also works in the lessons with a page.
- The answer and the twist answer on the left show what they print, in the same way.
- The boxes under a twist look at two things: what your script printed, and what your functions give back. They call your functions with other numbers than the ones in the lesson. A function that only works for one example does not get its box.
- **Bigger console** gives the console the whole space.
- **Download** in a project with only a script gives you a small page that runs the script. Open it, press \`F12\` and click Console.

### A loop that never stops

- A loop with a wrong condition runs forever. In a normal browser tab that freezes the page, and you lose what you typed.
- Here such a loop is stopped after two seconds. A red line says: *This loop does not stop. Look at its condition: it never becomes false.* It names the line of the loop.
- How it works: before your code runs, the site adds a small guard to the condition of every \`while\` loop and every \`for\` loop with three parts. Your code in the editor is not changed, and a downloaded file has no guard in it.
- A loop that prints a lot is cut off too: the console shows 300 lines, and then one line that says the rest is not shown.

### Values print as themselves

- \`console.log(0 / 0)\` now prints \`NaN\`. Before, it printed \`null\`, which was wrong. The same for \`Infinity\`, and for \`undefined\` inside an array or an object.

### Check boxes that stayed empty

- The report: in unit 3, lesson 3, the twist was in the editor and the result showed it, but three of the four boxes stayed empty.
- What the picture shows: the boxes held the results of an **older version** of the page, from before the twist was typed. The code was right.
- What is known and what is not: in tests, normal typing and pasting never produced this, at any zoom level. The exact trigger on that day is **not found**. What was found is why an old result could stay: the site asked the result page for its check results exactly once after every change. If that one question or its answer got lost, or the page never finished loading, the boxes kept the old result until the next change.
- This was tested on purpose. With the messages lost for one moment, version 1.7.1 keeps the old boxes until the code is changed again. This version repairs itself within two seconds.
- What changed:
  - Every version of your page has a number. An answer from an older version is thrown away, so old results can never be put into the boxes.
  - The page is asked at three moments that do not depend on each other: when it says it is ready, when its frame has loaded, and every two seconds while you look at the lesson.
  - The page also reports by itself after something changed in it: a click, typing in a form field, a new line in the console. Unit 5 needs this, where a button changes the page without a reload.
- If a box and your page ever disagree for longer than a few seconds, that is a different bug. Reloading the lesson with \`F5\` helps for the moment. Your code is saved.
`,
  },
  {
    version: "1.7.1",
    date: "2026-11-23T12:45:00-05:00",
    title: "A tag inside a new tag with Tab, Undo for short forms, and two drawings repaired",
    summary: "footer + Tab, then p + Tab, now makes a paragraph inside the footer on the same line. Undo brings a short form back as you typed it. The box-model drawing in unit 2 no longer has a crooked right side.",
    details: `
### A tag name inside a new container tag

- Type \`footer\`, press Tab, type \`p\`, press Tab. You now get \`<footer><p></p></footer>\`, with the cursor in the paragraph. Before, Tab jumped out of the footer and left the letter p behind.
- It works when both of these are true:
  - The tag name is the **only** thing inside the tag.
  - The tag is a **container**, a tag that holds other tags: \`div\`, \`section\`, \`header\`, \`footer\`, \`main\`, \`nav\`, \`article\`, \`aside\`, \`ul\`, \`ol\`, \`dl\`, \`table\` and its parts, \`form\`, \`fieldset\`, \`select\`, \`figure\`, \`details\`, \`body\`.
- Inside a tag for text (\`p\`, \`li\`, \`a\`, \`td\`, \`h1\`, \`button\`) nothing changed: in \`<li>menu</li>\` the word stays a word, and Tab jumps out.
- The catch you accepted: one word that is also a tag name, alone in a container, becomes a tag. \`<div>menu</div>\` + Tab gives \`<div><menu></menu></div>\`. Undo brings the word back.

### Undo for short forms

- Every short form is now a step of its own for Undo. One \`Ctrl\` \`Z\` brings back exactly what you typed: the list from \`ul>li*3\` becomes \`ul>li*3\` again, and a page from \`!\` becomes \`!\`.
- Before, typing and expanding in one quick go counted as one step. Undo then took away everything you had just typed.

### Two drawings repaired

- **Unit 2, lesson 4 (the box model).** The drawing of margin, border, padding and content was made of line characters in a code block. The code font of this site has no such characters, so the browser took them from another font with another width, and the right side did not line up. The drawing is now made of four real boxes. It is the box model, drawn with the box model.
- **Unit 20, lesson 2 (browser, Worker, model).** The same kind of drawing, repaired the same way: three real boxes with arrows.
- A test now refuses line characters in lesson files, so this cannot come back.
`,
  },
  {
    version: "1.7",
    date: "2026-11-22T09:04:00-05:00",
    title: "Tutor: a bigger model, a model menu, and an answer to any question",
    summary: "The tutor now asks GPT-OSS 120B, a bigger model made by OpenAI, and it answers every question, also when it is not about the lesson. A menu at the top of the panel chooses the model.",
    details: `
### Why

- The question "what does CSS stand for?" got the answer "I can only help you with the topics in this coding course". Two of the tutor's rules told the model to stay on the lesson, and the model followed them too strictly.
- The model was the cheapest good one on Cloudflare, with its thinking turned off.

### What changed

- **Every question gets an answer.** The two rules are gone. The tutor is now told: answer every question, any topic is fine, never say that you only help with the course. It still uses the lesson and your code when the question is about them.
- **A bigger model.** The tutor asks **GPT-OSS 120B**, an open model made by OpenAI. It thinks before it answers. It runs in your own Cloudflare account, on the free plan, like before. There is still no key and no other company in between.
- **A model menu.** At the top of the panel you choose between GPT-OSS 120B and **Gemma 4 26B**, the smaller model from before. Ask both the same question and keep the one you like. The site remembers your choice on this device.
- **When a model does not start**, the next one answers, and a line under the answer says which one it was.
- The tutor is told that it cannot look things up, and to say so for news and prices.

### The count: "About 74 questions left today"

- Cloudflare gives 10,000 "neurons" of AI use a day for free. A bigger model uses more neurons for the same question. So the tutor no longer counts questions. It counts neurons, and allows itself 9,000 a day.
- Before the model runs, the most the question can cost is set aside. When the answer is complete, the real cost is counted and the rest goes back. A short question costs little.
- With GPT-OSS 120B that is about 74 normal questions a day, and never fewer than about 29, even when every question is as long as it can be. With Gemma 4 26B it is about 225.
- When the bigger model has no room left, the smaller one often still has. The panel then says "No questions left today with this model".

### Not in the menu

- Kimi K2.5 was in my list of options. It is no longer in Cloudflare's model catalog, so it is left out.
- More models can be added in one place: the list \`MODELS\` in \`cloudflare/tutor.ts\`.

### Not tested with the real model

- All of this was tested with a stand-in model, not with the real GPT-OSS 120B.
- If the tutor has no answer, open **Details for fixing this** in the red box and copy what it shows. Until it is fixed, choose Gemma 4 26B in the menu: that one is known to work.
`,
  },
  {
    version: "1.6",
    date: "2026-11-22T04:51:00-05:00",
    title: "Unit 3: Layout",
    summary: "Unit 3 is written: 9 lessons about flexbox, grid, position and media queries, the quick check, and the project \"Responsive landing page\". The result has three new buttons: Phone, Tablet and Desktop.",
    details: `
### Unit 3 is written

- **Layout: put things where you want** has 9 lessons, a quick check and a unit project. Same four steps as before: read the answer, understand it, copy it, twist it.
- The editor has the HTML ready in every lesson. You type the layout in \`style.css\`.

| Lesson | You learn |
| --- | --- |
| 1. Block and inline | What the browser does by itself. \`display\`: \`block\`, \`inline\`, \`inline-block\`, \`none\` |
| 2. Flexbox: a row of things | \`display: flex\`, \`gap\`, and shares of the space with \`flex: 1\` |
| 3. Flexbox: centering and spacing | \`justify-content\`, \`align-items\`, \`flex-direction\`. Something exactly in the middle |
| 4. Flexbox: wrapping and a nav bar | A list as a menu, \`margin-left: auto\`, \`flex-wrap\` |
| 5. Grid: rows and columns | \`grid-template-columns\`, \`fr\`, \`repeat()\`, a box over two columns |
| 6. Grid: a photo gallery | \`auto-fit\` and \`minmax()\`: columns that follow the screen. \`object-fit\`, \`aspect-ratio\` |
| 7. Position | A bar that stays (\`sticky\`), a badge on a corner (\`absolute\` in \`relative\`), \`fixed\`, \`z-index\` |
| 8. Responsive: media queries | \`@media\`, \`max-width\`, \`min-width\`, breakpoints, the viewport line |
| 9. Mobile first | Write the phone page first, then add room for bigger screens |

### Phone, Tablet, Desktop

- The bar above the result has three new buttons. **Phone** shows the result 375 pixels wide, **Tablet** 768, **Desktop** 1200.
- A page that is wider than its place is shown smaller, so you see its whole width. The bar says how much, for example "1200 px wide, shown at 72%". The page itself still acts as if it has the full width, so media queries work.
- Press the same button again to go back to the normal width.
- The results next to the lesson text get the same buttons when their code has a media query or columns that follow the screen.
- The buttons work in every unit, also on your old pages.

### The project

- **Responsive landing page.** A page for Dock Planner, a made-up app for warehouses: a nav bar that stays at the top, a hero with a button and a picture, three feature boxes, a footer.
- Eight steps. You build the phone page first. Then one block of CSS for tablets and one for desktops.
- *Make it yours* at the end: your own product, colors, a fourth box, the picture on the other side.
- *On your computer* shows the same phone view in your own browser: \`F12\`, then \`Ctrl\` \`Shift\` \`M\`.

### How the checks work in this unit

- Checks about a media query read your CSS rules, not the size of the result. So they give the same answer whatever button is pressed.
`,
  },
  {
    version: "1.5.3",
    date: "2026-11-22T04:29:00-05:00",
    title: "Pair boxes only after a click",
    summary: "The boxes around two brackets or two tag names that belong together no longer show while you type. They show when you click, and go away when you type again.",
    details: `
### Why

- The editor draws a box around the two parts of a pair: \`<\` and \`>\`, \`{\` and \`}\`, or the name in \`<span>\` and in \`</span>\`.
- The box and the cursor have the same color. When the cursor stood at the edge of a box, you could not see it. In \`code|</span>\` it was hard to tell if the cursor was before or after the tag.

### What changed

- **While you type: no boxes.** Also no boxes when you move with the arrow keys, Home, End or Tab. The cursor is the only yellow line.
- **After a click: boxes.** Click next to a bracket, or in the name of a tag, and the pair gets its boxes. This also works when you click the place where the cursor already is.
- **Type again and they are gone.**
- This is the same in HTML, CSS and JavaScript.

### Still the same

- **Rename both tags at once** works as before. The thin line under the two names stays while you type in a name. It is under the text, so it does not hide the cursor, and it is the sign that both names change.
`,
  },
  {
    version: "1.5.2",
    date: "2026-11-21T20:09:00-05:00",
    title: "Fix: the tutor had no answer for any question",
    summary: "On the published site the tutor said \"did not write an answer\" every time. It now asks the model to answer without thinking first, reads the answer in more places, and shows what the model sent when an answer is still missing.",
    details: `
### What went wrong

- The question reached the server, and the AI model sent something back. The count of questions went down, which proves both.
- But the site found **no answer text** in what came back. So it showed "The tutor did not write an answer this time".
- The model of the tutor can **think** before it answers. A server can send that thinking in a separate place from the answer. The site only read the place for the answer. The most likely story: the model used its room for thinking, or its answer came in the place for thinking.
- Before this version the tutor was only tested with a stand-in model, not with the real one. The stand-in never thinks.

### What changed

- **No thinking first.** The server now asks the model to answer at once. A question about a lesson does not need long thinking. If the model refuses that switch, the server asks again without it.
- **A little more room.** An answer may now use 1,500 tokens (before: 1,000). If a model thinks anyway, it can still reach the answer. The limit stays at 80 questions a day: the sum still ends under the free amount.
- **The answer is read in more places.** In the place for thinking (when the model was done and wrote nothing else), in parts, all at once, and as plain lines. The marks Gemma puts around its thinking are taken out.
- **A clearer message.** "The AI model thought about the question but did not get to the answer" is now its own message.
- **Details for fixing this.** When an answer is missing, the red box has a small link with this name. It shows which model answered, why it stopped, and the first and last pieces it sent. **Copy the details** copies them. With these, the cause is no longer a guess.
- **Ask again** now comes first in the red box.

### Not tested with the real model

- This fix follows the most likely causes. It was tested with a stand-in model that copies them, not with the real model.
- If the tutor still has no answer after you publish, open **Details for fixing this** and copy what it shows.
- Unit 20 uses the same model. Its lessons get the same correction once the details show what the real model sends.
`,
  },
  {
    version: "1.5.1",
    date: "2026-11-21T19:15:00-05:00",
    title: "Fix: Tab after Enter inside a new tag",
    summary: "After `footer` + Tab and then Enter, `p` + Tab made no paragraph, and yellow bars stayed on the empty lines. Fixed.",
    details: `
### What went wrong

- A short form leaves **stops** behind: the places Tab jumps to next. \`footer\` + Tab gives \`<footer></footer>\` with one stop inside and one after it.
- When you pressed Enter inside the new tag, those stops stayed alive. The yellow bars on the empty lines were the first stop, stretched over the new lines.
- The next Tab did not look at what you typed. It jumped to the old stop after \`</footer>\`. So \`p\` + Tab left a plain "p" behind, and Tab on an empty line did not indent.

### What changed

- **A new line ends the stops.** Press Enter (or \`Ctrl\` \`Enter\`) inside a new tag, and the stops are gone. The yellow bars go with them. From there, Tab does its normal jobs: expand a short form, jump over a closing tag, or indent.
- **A short form wins over a stop.** If the text in front of the cursor is a short form, Tab expands it, also while an old stop is still waiting. \`div\` + Tab, then \`p.note\` + Tab now gives a paragraph inside the div.
- Stops on one line work as before: \`a\` + Tab, the address, Tab, the text, Tab. So does a list from \`ul>li*3\`.

### Still the same, on purpose

- One plain word right in front of a closing tag stays a word: in \`<footer>p|</footer>\` on one line, Tab jumps out and does not make a paragraph. This rule keeps words such as "menu" or "link" from turning into tags inside a sentence.
`,
  },
  {
    version: "1.5",
    date: "2026-11-21T17:32:00-05:00",
    title: "Unit 20: build an AI chat helper",
    summary: "Unit 20 is written: 8 lessons that build a chat helper the proper way, on your own computer, plus a new kind of lesson page for code that does not run in the browser.",
    details: `
### Unit 20 is written

- **AI in your site: build a chat helper** has 8 lessons, a quick check and a project. It was written out of order, before the units in between, because you asked for it.
- You build one small project, a helper for a bakery page, and every lesson adds one part to it.
- It uses JavaScript in every lesson. Every line is explained, but the language itself is taught in units 4 to 6. If the code is hard to read, this unit will be easier after those.

| Lesson | You build |
| --- | --- |
| 1. Messages in, text out | The list of messages a model gets, printed with Node. No AI yet |
| 2. The Worker in the middle | A page that asks your own small server, and why a key must never be in the page |
| 3. Call a model | The Worker asks a real model through Cloudflare's AI binding |
| 4. The system prompt | Instructions that decide who the helper is and how it answers |
| 5. Context | The text of the page travels with the question, so the helper knows your facts |
| 6. Streaming | The answer appears while it is written |
| 7. Limits | A key for who may ask, and a daily count that keeps it free |
| 8. Another model | A backup model, and what changes with another provider |

- **The project:** read the real tutor of this site with a table that says where each lesson lives in its code, turn the helper into one for a page of your own, and put it online with its key and its daily limit.

### Lessons that run on your computer

- Code for a server cannot run in the site's editor. Lessons of such units have a new page: the same four steps, without the editor.
- **Step 3 is "Copy it and run it"**: the commands to type in your terminal, and what you should see.
- **Under the twist you tick the boxes yourself**, because the site cannot see your computer. The ticks are saved and follow you to your other devices.
- The tutor is on these pages too. It sees the lesson, but not the files on your computer, so paste the lines you ask about.
- Quick checks and projects of these units use the same kind of page.

### The tutor is quieter

- The **Ask the tutor** button is now a small robot head in the bottom **right** corner. It is faint while you work, turns solid when you point at it, and opens only when you click it.
- The panel opens on the right. **Move left** puts the panel and the robot on the other side, and this device remembers it.
- Fixed: with the panel on the right, closing it put the button back in the left corner. The button now stays on the side of the panel.

### What was tested, and what was not

- Every piece of code in the 8 lessons was run, stage by stage, with a stand-in for the AI model: the answers and the twist answers.
- The finished helper was run in a real browser against a local Worker: the key, the daily count, streaming, the backup model.
- **Not tested: the real model, and the commands that talk to your Cloudflare account** (\`wrangler login\`, \`wrangler kv namespace create\`, \`wrangler deploy\`, \`wrangler secret put\`). They need your account. If one of them answers differently from what the lesson says, tell me what it printed.

### Fixed

- In explanations, a piece of code in the middle of a sentence was shown as a dark heading. Only the code a point starts with is a heading now.
`,
  },
  {
    version: "1.4",
    date: "2026-11-21T14:14:00-05:00",
    title: "Unit 2: CSS",
    summary: "Unit 2 is written: 11 lessons about CSS, the quick check, and the project \"Profile page with two themes\".",
    details: `
### Unit 2 is written

- **CSS: make it look good** has 11 lessons, a quick check and a unit project. Same four steps as unit 1: read the answer, understand it, copy it, twist it.
- The editor has two tabs in this unit: \`index.html\` and \`style.css\`. That is how real sites keep their CSS.
- The checks under a twist read the real styles of your page. "The heading is dark blue" is only ticked when the browser really shows it dark blue.

| Lesson | You learn |
| --- | --- |
| 1. Your first style rule | Connect \`style.css\`, and what selector, property and value are |
| 2. Colors | Names, hex codes and \`rgb()\`. Text color and background color |
| 3. Text | Font, size, weight, line height, alignment |
| 4. The box model | Padding, border and margin |
| 5. Classes | \`.card\`, two classes on one element, and when to use an id |
| 6. Width and units | \`max-width\`, centering a column, \`px\`, \`%\` and \`rem\` |
| 7. Backgrounds and corners | Layers of color, round corners, a round picture, a gradient |
| 8. Hover and focus | \`:hover\` for the mouse, \`:focus-visible\` for the keyboard |
| 9. Variables | One place for your colors |
| 10. Shadows and motion | \`box-shadow\`, \`transition\`, \`@keyframes\` |
| 11. Light and dark themes | A dark theme with a switch, without JavaScript |

### The project

- **Profile page with two themes.** Sam's page from unit 1 gets a header, cards, a clean table, a form that is nice to fill in, and a dark theme.
- Eight steps. Each one gives you the CSS and explains every part of it.
- *Make it yours* at the end: your colors, your corners, your font, your own text.

### Fixed

- **Bigger result** showed only a thin strip of the page. It now gives the result the whole space.
- The small piece of CSS in lesson 10 of unit 1 is written one declaration per line, like everywhere else. Format leaves it alone now.
`,
  },
  {
    version: "1.3",
    date: "2026-11-21T13:57:00-05:00",
    title: "Four more ways to type faster",
    summary: "Wrap selected text in a tag, rename both tags at once, a Format button, and short forms for CSS.",
    details: `
### Wrap with a tag

- Select some text and press \`Alt\` \`W\`. A small bar opens at the top of the editor.
- Type a short form and press Enter. \`Hello\` with \`strong\` becomes \`<strong>Hello</strong>\`.
- \`a\` gives \`<a href="">…</a>\` and puts the cursor in \`href\`.
- Several lines with \`div.card\` get a box around them. Several lines with \`ul>li*\` become a list, one item for every line.
- With nothing selected, it wraps the text of the line the cursor is on. \`Esc\` closes the bar.
- In VS Code this is *Emmet: Wrap with Abbreviation*.

### Rename both tags at once

- Put the cursor in the name of a tag and change it. The closing tag changes with it.
- It works from the closing tag too, and while you delete the whole name and type a new one.
- Both names are underlined while they are linked.
- An attribute you add (\`class="x"\`) stays in the opening tag only.
- One Undo takes both changes back. In VS Code this is *linked editing*.

### Format

- The editor bar has a **Format** button. \`Shift\` \`Alt\` \`F\` does the same, like in VS Code.
- It puts every line at the right indent, in HTML, CSS and JavaScript. CSS inside \`<style>\` gets one declaration per line.
- It only moves your code. It never rewrites it: \`<br>\` stays \`<br>\`, and a long line is never broken.
- It is the formatter VS Code uses for HTML. The lessons' own code comes out of it unchanged.
- Undo brings back the text from before.

### Short forms for CSS

- Between the \`{\` and \`}\` of a rule, a short form becomes a full line: \`m10\` is \`margin: 10px;\`, \`p10-20\` is \`padding: 10px 20px;\`, \`fz18\` is \`font-size: 18px;\`, \`c#333\` is \`color: #333;\`.
- Some words work too: \`df\` is \`display: flex;\`, \`tac\` is \`text-align: center;\`, \`fwb\` is \`font-weight: bold;\`, \`bgc\` is \`background-color: #fff;\` with the cursor on the color.
- A small list shows what you will get. Tab or Enter accepts it.
- It works in \`.css\` files, inside \`<style>\` and inside \`style=""\`.
- Words only work when they are on a fixed, checked list. Emmet itself guesses when it does not know a word. Here a short form never becomes something you did not mean.
- The Guide has the table under *Type faster*.

### Fixed

- Selected text on the line the cursor is on was almost invisible. The line highlight now steps aside while text is selected.
`,
  },
  {
    version: "1.2",
    date: "2026-11-21T13:26:00-05:00",
    title: "About, the page starter and the tutor",
    summary: "An About tab with the history of every version, `!` + Enter to start a page, and a tutor you can ask when a lesson is not clear.",
    details: `
### About tab

- The Guide now has a second tab, **About**. It shows the version you are using and every version before it.
- Each version has the time it was finished and a short description. Click a version to read everything that changed, and how to use it.
- From now on, every update adds an entry here.

### Page starter: \`!\` then Enter

- Type \`!\` in an empty HTML file. A small list opens and shows what you will get: a whole empty page.
- Press **Enter** (or Tab) to accept it. The cursor lands on the page title. Tab moves on into the \`body\`.
- The same list opens for other short forms, such as \`ul>li*3\` or \`div.card\`. It shows the HTML before you accept it.
- A plain tag name, such as \`p\`, still expands with Tab only. This keeps Enter free for starting a new line.
- To keep what you typed as normal text, press **Esc**. The list closes and Enter makes a new line again.
- The list for \`!\` only opens when it stands alone on its line and the file has no page yet. A page inside a page is never what you want.
- A list that is on the screen now works at once. Before, a very fast Tab or Enter could miss it.

### The tutor

- Lessons, quick checks and unit projects have a new button in the bottom left corner: **Ask the tutor**.
- Ask anything about the lesson in your own words, for example "what is an id for?". The tutor answers in plain words, with a small example.
- The tutor can see the lesson you are on and the code in your editor. So "why does my code not work?" is a good question.
- Select a piece of the text or the code in the lesson first, and a button appears to ask about exactly that part.
- Ready-made questions: explain it more simply, show one more example, what is wrong with my code.
- The panel lies over a part of the page. **Move right** puts it on the other side. On a very wide screen it fits beside the lesson.
- It works on the published site, on a linked device.

How it is built, and what it costs:

- The tutor is an open AI model that runs on Cloudflare Workers AI, in the same Cloudflare account that hosts this site. There is no other company in between and no API key in the browser.
- Cloudflare gives every account a free amount of AI use each day. The site allows 80 tutor questions a day. That number is chosen so that even 80 very long questions stay inside the free amount.
- The count starts again every day at midnight UTC.
- An AI model can be wrong. When the tutor and the lesson say different things, trust the lesson.

### Fixed

- Opening your device link in a tab that already shows the site now links the device. Before, it showed "there is no page at this address".

### Curriculum

- New unit in track 4: **AI in your site: build a chat helper**. Eight lessons and a project that rebuild this tutor step by step, the proper way: on your own server, without a middleman.
- The course now has 38 units and 314 lessons.
`,
  },
  {
    version: "1.1",
    date: "2026-11-20T14:36:00-05:00",
    title: "Wide screens, themes and fast typing",
    summary: "The site is centered on wide screens, has 45 VS Code themes, and the editor got the fast-typing keys of VS Code.",
    details: `
### Centered on wide screens

- Lesson pages and the top bar stay in the middle of the screen. They are never wider than 1800 pixels.
- Before this, an ultra-wide monitor pushed the lesson text to one side and stretched the editor.

### Themes

- **Settings** has a gallery with 45 well-known VS Code themes, dark and light, next to TururuCoding's own look. Some of them: One Dark Pro, Dracula, GitHub, Night Owl, Tokyo Night, Catppuccin, Monokai, Nord, Gruvbox, Ayu, Solarized, SynthWave '84, Shades of Purple, Cobalt2.
- The colors are read from each theme's own files, so a theme looks here the way it looks in VS Code.
- **Use the theme for the whole site** (on at the start): the pages, the menu and the buttons take the theme's colors too. Turn it off and only the code areas change.
- The Result area always stays white, because it shows your page the way a browser shows it.
- Your theme follows you to your other linked devices.

### Fast typing

**Tab jumps out.** When a closing tag, a bracket or a quote is right after the cursor, Tab jumps over it.

- Example: the cursor is in \`you|</p>\`. Press Tab and it stands after \`</p>\`. Press Enter and you are on the next line.
- In VS Code this is what the TabOut extension does.

**Short forms (Emmet).** Type a short form and press Tab. It becomes full HTML. Tab again moves to the next empty spot, and at the end it jumps out.

| Type this, then Tab | You get |
| --- | --- |
| \`p\` | \`<p></p>\`, with the cursor inside |
| \`a\` | \`<a href=""></a>\`: first the address, Tab, then the text |
| \`img\` | \`<img src="" alt="">\` |
| \`ul>li*3\` | A list with three items |
| \`div.card\` | \`<div class="card"></div>\` |
| \`section#about>h2+p\` | A section with the id \`about\`, with a heading and a paragraph |
| \`!\` | A whole empty page |

- Short forms only work for real HTML tags, typed in small letters, standing alone. A word in a sentence, such as "menu" or "link", stays a word.

**New lines.**

- \`Ctrl\` \`Enter\`: a new line below, from anywhere in the line. You do not have to go to the end first.
- \`Ctrl\` \`Shift\` \`Enter\`: a new line above.

**More keys.**

- \`Alt\` \`↑\` or \`↓\` moves the line. \`Shift\` \`Alt\` \`↓\` copies it.
- \`Ctrl\` \`/\` turns the line into a comment, and back.
- \`Ctrl\` \`D\` selects the next place the same word appears.
- Tab accepts a suggestion from the list.

**Keys button.** The editor bar has a **Keys** button that shows all of this at any time. The Guide has the same list under *Type faster*.

### Under the hood

- Code is now colored by what it is (tag, attribute, text in quotes, CSS property and so on), using the names VS Code themes use.
- After an update, \`cloud-deploy.bat\` and \`start.bat\` install new parts by themselves.
`,
  },
  {
    version: "1.0",
    date: "2026-11-20T13:54:00-05:00",
    title: "The first version",
    summary: "The site, the whole curriculum map, unit 1 (HTML) fully written, and syncing between your devices.",
    details: `
### The method

- Every lesson has four steps: **read the answer**, **understand it**, **copy it**, **twist it**.
- No answer is ever hidden. The twist answer is open, with the changed lines marked.

### The site

- **Map:** the whole course on one page, with one dot for every lesson and a square for every unit project.
- **Lessons:** an editor with a live result next to it. Nothing to install. Checks under each twist tick themselves while you type.
- **Console:** opens under the result when your code prints something or has an error.
- **Quick check:** every unit starts with one task. If nothing in it is new, skip the unit with one click.
- **Unit projects:** a finished example first, then every step with its code and the reason for it.
- **My work:** everything you wrote, running, with a download for each page.
- **Settings:** light and dark paper, fold the twist answer, your devices, backup and restore.

### The curriculum

- 8 tracks, 37 units, 306 lessons, a project for every unit and a capstone for every track.
- Tracks: web foundations, front end with React, back end and databases, cloud and deploy, security and payments, mobile with React Native and Expo, SQL and data for inventory work, working with AI coders.
- **Unit 1 (HTML) is written:** 10 lessons, the quick check and the profile page project.

### Your devices

- Progress and code are saved in the browser by themselves.
- One Cloudflare Worker hosts the site and syncs your devices. A device is linked by opening your private device link once.
- The server only keeps a scrambled form (a hash) of your device key, never the key.
- \`cloud-deploy.bat\` publishes the site. \`start.bat\` runs it on your own computer.
`,
  },
];

export const currentVersion = releases[0].version;

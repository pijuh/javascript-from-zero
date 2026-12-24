# JavaScript from Zero #13: Modules and npm

JavaScript from Zero · Episode 13 · Level 1 (beginner)

- Video: Coming soon (link added when the video is published)
- Lesson page: https://academy.pijuh.com/courses/javascript-from-zero/episode/13

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

This lesson has npm packages. In each folder that has a `package.json`, run `npm install` first.

Recorded with Node.js v22.23.5.

Commands used in the lesson:

```
# in seeker-cafe/
node receipt.js
npm init -y
npm pkg set type=module
node receipt-no-ext.js
node receipt-wrong-import.js
node twice.js
npm install dayjs
node due.js
npm pkg set scripts.start="node receipt.js" scripts.due="node due.js"
npm start
npm run due
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node receipt.js
Chai......   350
Mandazi...   120
Samosa....    80
Samosa costs 80
```

```
$ node receipt.js
Chai......   350
Mandazi...   120
Samosa....    80
Samosa costs 80
```


## Your turn

Create prices.js with two named exports: addTip(total, percent) and formatKES(amount). Import both in challenge.js and print 550 with a 10 percent tip. Then add an npm script called "challenge" that runs it.

Hints:
- export function addTip(total, percent) { … }; Math.round for whole shillings; Expected: Total with tip: KES 605

The answer is shown in a coming Practice Lab; its code appears in [practice-lab](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.

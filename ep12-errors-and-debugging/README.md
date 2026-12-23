# JavaScript from Zero #12: Errors and Debugging

JavaScript from Zero · Episode 12 · Level 1 (beginner)

- Video: Coming soon (link added when the video is published)
- Lesson page: https://academy.pijuh.com/courses/javascript-from-zero/episode/12

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

Recorded with Node.js v22.23.5.

Commands used in the lesson:

```
node reference-error.js
node syntax-error.js
node stack.js
node throw-validate.js
node try-catch.js
node rethrow.js
node swallow-mistake.js
node swallow-fixed.js
node debug-total.js
node debug-fixed.js
node challenge.js
# in node inspect (built-in debugger), added 2026-12-10 for the s19d terminal scene
node inspect debug-total.js
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node rethrow.js
Could not load the saved order
because: Expected property name or '}' in JSON at position 2 (line 1 column 3)
```

```
$ node swallow-mistake.js
Total: 350
```


## Your turn

Open challenge.js. Write parsePrice(text): return a number, or throw an Error if the text isn't a positive number. Loop over the typed prices with try/catch, total the good ones, and print a message for each bad one.

Hints:
- Number(text), then check Number.isNaN(value) || value <= 0; throw new Error(`"${text}" is not a valid price`); Expected: two Skipped lines, then Total: 470

The answer is shown in **Practice Lab #5** and its code appears in [practice-lab/lab05](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.

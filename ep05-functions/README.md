# JavaScript from Zero #5: Functions

JavaScript from Zero · Episode 5 · Level 1 (beginner)

- Video: https://www.youtube.com/watch?v=jl2e9dtfyyg
- Lesson page: https://academy.pijuh.com/courses/javascript-from-zero/episode/5

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

Recorded with Node.js v24.11.0.

Commands used in the lesson:

```
node receipt-functions.js
node hello-function.js
node parameters.js
node default-parameter.js
node param-order.js
node tip.js
node no-return.js
node forgot-brackets.js
node mistake-scope.js
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node receipt-functions.js
Chai: KES 350
Mandazi: KES 120
Tip: KES 47
Total: KES 517
```

```
$ node hello-function.js
Hello, Seeker!
Hello, Seeker!
```


## Your turn

Create bill.js. Write a function called totalWithTip that takes an amount and a percent, and returns the amount plus the tip. Print totalWithTip for 350 at 10 percent, and for 1200 at 15 percent.

Hints:
- Work out the tip first, then add it to the amount; Return the total. Print it outside the function; Check: 385 and 1380

The answer is shown in **Practice Lab #3** and its code appears in [practice-lab/lab03](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.

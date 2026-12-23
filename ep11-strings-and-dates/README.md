# JavaScript from Zero #11: Strings and Dates

JavaScript from Zero · Episode 11 · Level 1 (beginner)

- Video: Coming soon (link added when the video is published)
- Lesson page: https://academy.pijuh.com/courses/javascript-from-zero/episode/11

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

Recorded with Node.js v22.23.5.

Commands used in the lesson:

```
node strings-basics.js
node split-join.js
node search.js
node immutable-mistake.js
node receipt-lines.js
node money.js
node dates-basics.js
node month-mistake.js
node date-math.js
node challenge.js
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node strings-basics.js
[Wanjiku Kamau] 13
WANJIKU KAMAU
W Wanjiku
true true
```

```
$ node split-join.js
[ 'Chai', 'Mandazi', 'Samosa' ]
3 items
Chai + Mandazi + Samosa
Chai / Mandazi / Samosa
```


## Your turn

Open challenge.js. Print a header with the shop name in capitals and the date as Mon 28 Dec 2026, then one line per item, padded like the receipt.

Hints:
- toUpperCase() for the name; toLocaleDateString("en-GB", { timeZone: "Africa/Nairobi", weekday: "short", day: "numeric", month: "short", year: "numeric" }); padEnd(10, ".") and padStart(6)

The answer is shown in **Practice Lab #5** and its code appears in [practice-lab/lab05](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.

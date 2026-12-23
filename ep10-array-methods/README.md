# JavaScript from Zero #10: map, filter and reduce

JavaScript from Zero · Episode 10 · Level 1 (beginner)

- Video: Coming soon (link added when the video is published)
- Lesson page: https://academy.pijuh.com/courses/javascript-from-zero/episode/10

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

Recorded with Node.js v22.23.5.

Commands used in the lesson:

```
node map-basics.js
node map-index.js
node filter-basics.js
node reduce-basics.js
node reduce-steps.js
node chain.js
node find-some-every.js
node sort-copy.js
node map-mistake.js
node map-fixed.js
node foreach-mistake.js
node reduce-empty.js
node challenge.js
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node map-basics.js
[
  'Chai: KES 350',
  'Mandazi: KES 120',
  'Samosa: KES 80',
  'Chapati: KES 60'
]
4 4
```

```
$ node map-index.js
1. Chai
2. Mandazi
3. Samosa
4. Chapati
```


## Your turn

Open challenge.js. Using filter, map and reduce, print the total owed by unpaid orders and the names of the unpaid customers.

Hints:
- filter((order) => !order.paid) keeps the unpaid ones; reduce with 0 adds up their totals; map gives the names; join(", ") makes one line

The answer is shown in **Practice Lab #5** and its code appears in [practice-lab/lab05](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.

# JavaScript from Zero #7: Objects

JavaScript from Zero · Episode 7 · Level 1 (beginner)

- Video: https://www.youtube.com/watch?v=Qg2TGSKyEWE
- Lesson page: https://academy.pijuh.com/courses/javascript-from-zero/episode/7

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

Recorded with Node.js v22.23.5.

Commands used in the lesson:

```
node objects-basics.js
node objects-change.js
node objects-missing.js
node objects-safe.js
node objects-nested.js
node receipt-object.js
node object-function.js
node object-reference.js
node object-keys.js
node customer.js
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node objects-basics.js
{ name: 'Chai', price: 350, hot: true }
Chai
350
```

```
$ node objects-change.js
{ name: 'Chai', price: 300, size: 'large' }
Chai
```


## Your turn

Create customer.js with { name: "Amina", visits: 3 }. Add one visit, add a favourite property, print the object, then write greet(customer) that returns a welcome line.

Hints:
- customer.visits = customer.visits + 1; Adding a property is just an assignment; Expected: Karibu again, Amina! Visit 4.

The answer is shown in **Practice Lab #4** and its code appears in [practice-lab/lab04](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.

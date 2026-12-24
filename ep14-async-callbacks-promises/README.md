# JavaScript from Zero #14: Callbacks and Promises

JavaScript from Zero · Episode 14 · Level 1 (beginner)

- Video: Coming soon (link added when the video is published)
- Lesson page: https://academy.pijuh.com/courses/javascript-from-zero/episode/14

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

This lesson has npm packages. In each folder that has a `package.json`, run `npm install` first.

Recorded with Node.js v22.23.5.

Commands used in the lesson:

```
# in kitchen/
node timer.js
node read-callback.js
node nested.js
node promise-then.js
node chain.js
node serve.js
node forgot-await.js
node together.js
node read-await.js
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node timer.js
Order placed
Waiting for the kitchen...
Chai is ready
```

```
$ node read-callback.js
Reading files...
Could not read orders: ENOENT: no such file or directory, open 'missing.json'
Orders file has 94 characters
```


## Your turn

Open challenge.js. Write async function serveOrder(dishes): await cook(dish, 200) for each dish in order and print the message. If a dish fails, print Skipped: and the error, then carry on. Finish with Order done.

Hints:
- for (const dish of dishes) { … }; Put try
- catch inside the loop, not around it; Expected: Chai ready, Skipped: Samosa is sold out, Mandazi ready, Order done

The answer is shown in a coming Practice Lab; its code appears in [practice-lab](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.

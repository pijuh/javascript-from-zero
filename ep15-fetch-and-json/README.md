# JavaScript from Zero #15: fetch and JSON

JavaScript from Zero · Episode 15 · Level 1 (beginner)

- Video: Coming soon (link added when the video is published)
- Lesson page: https://academy.pijuh.com/courses/javascript-from-zero/episode/15

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

This lesson has npm packages. In each folder that has a `package.json`, run `npm install` first.

Recorded with Node.js v22.23.5.

Commands used in the lesson:

```
# in cafe-api/
node json-basics.js
node json-mistake.js
node fetch-menu.js
node fetch-404.js
node fetch-safe.js
node post-order.js
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node json-basics.js
{"customer":"Wanjiku","items":["Chai","Mandazi"],"total":470,"paid":false}
string
{
  "customer": "Wanjiku",
  "items": [
    "Chai",
    "Mandazi"
  ],
  "total": 470,
  "paid": false
}
Mandazi 500
```

```
$ node fetch-menu.js
200 application/json
Chai......   350
Mandazi...   120
Samosa....    80
```


## Your turn

Start server.js, then in challenge.js fetch /menu. If res.ok is false, throw an Error with the status. Print only the items that are available and cost less than 200, padded like the receipt, then how many were left out.

Hints:
- menu.filter((item) => item.available && item.price < 200); Left out = menu.length - cheap.length; Expected: Mandazi...   120, then Left out: 2

The answer is shown in a coming Practice Lab; its code appears in [practice-lab](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.

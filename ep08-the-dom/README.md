# JavaScript from Zero #8: The DOM

JavaScript from Zero · Episode 8 · Level 1 (beginner)

- Video: https://www.youtube.com/watch?v=tZDa8LgUvFM
- Lesson page: https://academy.pijuh.com/courses/javascript-from-zero/episode/8

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

Recorded with Node.js v22.23.5.

Browser pages: open `dom-receipt/index.html` in your browser (double-click it, or use VS Code Live Server).

Commands used in the lesson:

```
# in dom-receipt/
node --check script.js && echo "script.js: syntax OK"
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node --check script.js && echo "script.js: syntax OK"
script.js: syntax OK
```


## Your turn

Add Samosa (KES 80) to the receipt items. Then, under the list, add a paragraph that says Items: 3, built with createElement and the array's length.

Hints:
- Add one object to the items array; createElement("p"), set textContent, then list.after(...); Expected: three items, Items: 3, Total: KES 550

The answer is shown in **Practice Lab #4** and its code appears in [practice-lab/lab04](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.

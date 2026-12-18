# JavaScript from Zero #2: Variables and Data Types

JavaScript from Zero · Episode 2 · Level 1 (beginner)

- Video: https://www.youtube.com/watch?v=8w6xF7bJRZE
- Lesson page: https://academy.pijuh.com/courses/javascript-from-zero/episode/2

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

Recorded with Node.js v22.23.5.

Commands used in the lesson:

```
node variables.js
node const-error.js
node var-problem.js
node let-protects.js
node types.js
node receipt.js
node -p '"350" + 50'
node -p '350 + 50'
node -p '0.1 * 350'
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node variables.js
Seeker Cafe
2
3
```

```
$ node var-problem.js
900
```


## Your turn

Create profile.js for a student. Use: a const name (string), a let coursesDone (number), hoursPerWeek (a decimal), isActive (boolean), mentor set to null, and graduationDate with no value. Add 1 to coursesDone. Print the typeof each variable, then one sentence using a template literal.

Hints:
- Start with const; use let only for coursesDone and graduationDate; To add one: coursesDone = coursesDone + 1; Wrap the sentence in backticks and use ${ }

The answer is shown in **Practice Lab #1** and its code appears in [practice-lab/lab01](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.

# JavaScript from Zero #1: What JS Is & How to Set It Up

JavaScript from Zero · Episode 1 · Level 1 (beginner)

- Video: https://www.youtube.com/watch?v=evcGFzO7QCI
- Lesson page: https://academy.pijuh.com/courses/javascript-from-zero/episode/1


## Setup, step by step (frames from the video)

1. Download Node.js (LTS) from nodejs.org. On Windows pick **Windows Installer (.msi)**.

   ![Step 1](setup-screenshots/step01.jpg)

2. Run the installer and click **Next**.

   ![Step 2](setup-screenshots/step02.jpg)

3. Keep the default features, including **Add to PATH**, then finish the install.

   ![Step 3](setup-screenshots/step03.jpg)

4. On macOS or Linux, pick your system on the same download page and follow its commands.

   ![Step 4](setup-screenshots/step04.jpg)

5. Open a terminal: **Windows Terminal / PowerShell** on Windows, **Terminal** on macOS or Linux.

   ![Step 5](setup-screenshots/step05.jpg)

6. Check the install: `node -v` and `npm -v` both print a version.

   ![Step 6](setup-screenshots/step06.jpg)

7. Download VS Code from code.visualstudio.com and install it.

   ![Step 7](setup-screenshots/step07.jpg)

8. Make a folder for the course, for example `Documents\js-from-zero`.

   ![Step 8](setup-screenshots/step08.jpg)

9. In VS Code: **File > Open Folder...** and choose that folder.

   ![Step 9](setup-screenshots/step09.jpg)

10. Open the built-in terminal: **Terminal > New Terminal**. It starts inside your folder.

   ![Step 10](setup-screenshots/step10.jpg)

11. Open `index.html` in the browser, press **F12** (or Ctrl+Shift+J) and use the **Console** tab.

   ![Step 11](setup-screenshots/step11.jpg)

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

Recorded with Node.js v22.23.5.

Browser pages: open `index.html` in your browser (double-click it, or use VS Code Live Server).

Commands used in the lesson:

```
node hello.js
node first-program.js
node server.js   (run in background, then request it)
curl http://localhost:3000
node -p '2 + 3'
node -p '"pijuh".toUpperCase()'
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node hello.js
Hello, Seekers!
```

```
$ node first-program.js
Hello, Seekers!
I am learning JavaScript.
168
Hours in a week: 168
```


## Your turn

Create about-me.js. Make it print three lines: your name, your town or city, and the number of minutes in a day — calculated by JavaScript, not typed in. Run it with node.

Hints:
- Use console.log three times; For the maths, write 24 * 60 without quotes; Save the file before you run it

The answer is shown in **Practice Lab #1** and its code appears in [practice-lab/lab01](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.

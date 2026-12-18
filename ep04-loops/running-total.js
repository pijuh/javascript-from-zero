let total = 0;
let evens = 0;

for (let i = 1; i <= 100; i++) {
  total += i;
  if (i % 2 === 0) {
    evens++;
  }
}

console.log(`Sum of 1 to 100: ${total}`);
console.log(`Even numbers: ${evens}`);

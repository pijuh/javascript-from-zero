// Example fee rules, invented for this lesson.
// Not real rates from any provider.
const amount = 1500;
let fee;

if (amount <= 100) {
  fee = 0;
} else if (amount <= 1000) {
  fee = 10;
} else if (amount <= 5000) {
  fee = 30;
} else {
  fee = 60;
}

console.log(`Amount: ${amount} KES`);
console.log(`Fee: ${fee} KES`);
console.log(`Total: ${amount + fee} KES`);

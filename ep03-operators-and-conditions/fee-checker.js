// Example fee rules, invented for this lesson.
// Not real rates from any provider.
const balance = 2000;
const amount = 1990;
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

const total = amount + fee;
console.log(`Amount: ${amount} KES`);
console.log(`Fee: ${fee} KES`);
console.log(`Total: ${total} KES`);

if (amount > 0 && total <= balance) {
  console.log("Transaction approved");
} else {
  console.log("Transaction declined");
}

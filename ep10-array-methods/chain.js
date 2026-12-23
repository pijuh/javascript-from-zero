const orders = [
  { customer: "Wanjiku", total: 470, paid: true },
  { customer: "Ali", total: 200, paid: false },
  { customer: "Amina", total: 550, paid: true },
];

const paidTotal = orders
  .filter((order) => order.paid)
  .map((order) => order.total)
  .reduce((sum, amount) => sum + amount, 0);

console.log("Paid so far: KES", paidTotal);

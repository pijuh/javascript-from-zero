const menu = [
  { name: "Chai", price: 350 },
  { name: "Mandazi", price: 120 },
  { name: "Samosa", price: 80 },
  { name: "Chapati", price: 60 },
];

// The same reduce, printing every step.
const total = menu.reduce((sum, item) => {
  console.log(`sum ${sum} + ${item.name} ${item.price} = ${sum + item.price}`);
  return sum + item.price;
}, 0);
console.log("Total:", total);

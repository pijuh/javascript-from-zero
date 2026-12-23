const items = [
  { name: "Chai", price: 350 },
  { name: "Juice", price: "120" },
  { name: "Samosa", price: 80 },
];

const total = items.reduce((sum, item) => sum + Number(item.price), 0);
console.log("Total:", total);

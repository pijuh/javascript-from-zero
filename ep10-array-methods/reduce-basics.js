const menu = [
  { name: "Chai", price: 350 },
  { name: "Mandazi", price: 120 },
  { name: "Samosa", price: 80 },
  { name: "Chapati", price: 60 },
];

const total = menu.reduce((sum, item) => sum + item.price, 0);
console.log("Total:", total);

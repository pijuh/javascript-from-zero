const menu = [
  { name: "Chai", price: 350 },
  { name: "Mandazi", price: 120 },
  { name: "Samosa", price: 80 },
  { name: "Chapati", price: 60 },
];

console.log(menu.find((item) => item.price > 100));
console.log(menu.some((item) => item.price > 300));
console.log(menu.every((item) => item.price > 100));

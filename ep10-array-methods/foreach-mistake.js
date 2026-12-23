const menu = [
  { name: "Chai", price: 350 },
  { name: "Mandazi", price: 120 },
  { name: "Samosa", price: 80 },
  { name: "Chapati", price: 60 },
];

// Mistake: forEach runs a function for each item, but returns nothing.
const names = menu.forEach((item) => item.name);
console.log(names);

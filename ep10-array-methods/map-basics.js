const menu = [
  { name: "Chai", price: 350 },
  { name: "Mandazi", price: 120 },
  { name: "Samosa", price: 80 },
  { name: "Chapati", price: 60 },
];

const labels = menu.map((item) => `${item.name}: KES ${item.price}`);
console.log(labels);
console.log(menu.length, labels.length);

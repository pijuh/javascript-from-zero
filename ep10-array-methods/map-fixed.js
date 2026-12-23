const menu = [
  { name: "Chai", price: 350 },
  { name: "Mandazi", price: 120 },
  { name: "Samosa", price: 80 },
  { name: "Chapati", price: 60 },
];

const doubled = menu.map((item) => item.price * 2);
console.log(doubled);

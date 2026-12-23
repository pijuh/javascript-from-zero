const menu = [
  { name: "Chai", price: 350 },
  { name: "Mandazi", price: 120 },
  { name: "Samosa", price: 80 },
  { name: "Chapati", price: 60 },
];

const cheap = menu.filter((item) => item.price < 100);
console.log(cheap);
console.log("menu still has", menu.length, "items");

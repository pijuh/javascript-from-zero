const menu = [
  { name: "Chai", price: 350 },
  { name: "Mandazi", price: 120 },
  { name: "Samosa", price: 80 },
  { name: "Chapati", price: 60 },
];

const lines = menu.map((item, index) => `${index + 1}. ${item.name}`);
console.log(lines.join("\n"));

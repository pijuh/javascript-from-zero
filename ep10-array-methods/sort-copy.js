const menu = [
  { name: "Chai", price: 350 },
  { name: "Mandazi", price: 120 },
  { name: "Samosa", price: 80 },
  { name: "Chapati", price: 60 },
];

// sort changes the array itself. toSorted (Node 20+) returns a sorted copy.
const byPrice = menu.toSorted((a, b) => a.price - b.price);
console.log(byPrice.map((item) => item.name));
console.log(menu.map((item) => item.name));

menu.sort((a, b) => a.price - b.price);
console.log(menu.map((item) => item.name));

const items = [
  { name: "Chai", price: 350 },
  { name: "Mandazi", price: 120 },
  { name: "Samosa", price: 80 },
];

for (const item of items) {
  console.log(item.name.padEnd(10, ".") + String(item.price).padStart(6));
}
console.log("Total".padEnd(10, ".") + "550".padStart(6));

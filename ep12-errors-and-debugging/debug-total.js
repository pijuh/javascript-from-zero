// The total looks wrong. Print the values and their types to find out why.
const items = [
  { name: "Chai", price: 350 },
  { name: "Juice", price: "120" },
  { name: "Samosa", price: 80 },
];

let total = 0;
for (const item of items) {
  total += item.price;
  console.log(`after ${item.name}:`, total, typeof total);
}
console.table(items.map((item) => ({ name: item.name, price: item.price, type: typeof item.price })));

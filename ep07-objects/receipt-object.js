const receipt = {
  customer: "Wanjiku",
  items: [
    { name: "Chai", price: 350 },
    { name: "Mandazi", price: 120 },
  ],
};

console.log(`Receipt for ${receipt.customer}`);
let total = 0;
for (const item of receipt.items) {
  console.log(`${item.name}: KES ${item.price}`);
  total += item.price;
}
console.log(`Total: KES ${total}`);

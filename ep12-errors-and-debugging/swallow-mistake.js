// Mistake: an empty catch hides the problem. The total is wrong and nothing says why.
const items = [{ name: "Chai", price: 350 }, null, { name: "Samosa", price: 80 }];
let total = 0;
try {
  for (const item of items) total += item.price;
} catch (err) {}
console.log("Total:", total);

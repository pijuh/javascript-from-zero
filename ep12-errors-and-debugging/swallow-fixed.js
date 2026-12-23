// Better: say what went wrong, and decide what to do next.
const items = [{ name: "Chai", price: 350 }, null, { name: "Samosa", price: 80 }];
let total = 0;
try {
  for (const item of items) total += item.price;
} catch (err) {
  console.error("Could not total the order:", err.message);
}
console.log("Total:", total);

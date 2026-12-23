function addItem(order, item) {
  if (typeof item.price !== "number") {
    throw new TypeError(`price must be a number, got ${typeof item.price}`);
  }
  order.push(item);
}

const order = [];
const incoming = [
  { name: "Chai", price: 350 },
  { name: "Juice", price: "120" },
  { name: "Samosa", price: 80 },
];

for (const item of incoming) {
  try {
    addItem(order, item);
    console.log("added", item.name);
  } catch (err) {
    console.log(`skipped ${item.name}: ${err.name}: ${err.message}`);
  } finally {
    console.log("checked", item.name);
  }
}
console.log("order has", order.length, "items");

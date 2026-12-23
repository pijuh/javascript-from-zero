function addItem(order, item) {
  if (typeof item.price !== "number") {
    throw new TypeError(`price must be a number, got ${typeof item.price}`);
  }
  order.push(item);
}

const order = [];
addItem(order, { name: "Chai", price: 350 });
console.log("added Chai");
addItem(order, { name: "Juice", price: "120" });
console.log("added Juice");

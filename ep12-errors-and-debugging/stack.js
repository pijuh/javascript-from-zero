function printReceipt(order) {
  return formatLine(order.items[2]);
}

function formatLine(item) {
  return `${item.name}: KES ${item.price}`;
}

const order = { items: [{ name: "Chai", price: 350 }, { name: "Mandazi", price: 120 }] };
console.log(printReceipt(order));

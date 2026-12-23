const order = "Chai, Mandazi, Samosa";

const items = order.split(", ");
console.log(items);
console.log(items.length, "items");
console.log(items.join(" + "));
console.log(order.replaceAll(", ", " / "));

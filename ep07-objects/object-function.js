// A function can take an object and read its properties.
function lineText(item) {
  return `${item.name}: KES ${item.price}`;
}

const chai = { name: "Chai", price: 350 };
const samosa = { name: "Samosa", price: 80 };

console.log(lineText(chai));
console.log(lineText(samosa));

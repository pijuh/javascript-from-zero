const item = { name: "Chai", price: 350 };
const sameItem = item;
sameItem.price = 0;
console.log(item.price);

const copy = { ...item, price: 350 };
copy.name = "Chai Masala";
console.log(item.name, copy.name);

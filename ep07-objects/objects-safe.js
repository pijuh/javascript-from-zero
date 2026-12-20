const item = { name: "Chai", price: 350 };

if (item.extras) {
  console.log(item.extras.milk);
} else {
  console.log("No extras on this item");
}

console.log(item.extras?.milk);

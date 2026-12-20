const item = { name: "Chai", price: 350, hot: true };

console.log(Object.keys(item));

for (const key of Object.keys(item)) {
  console.log(`${key} -> ${item[key]}`);
}

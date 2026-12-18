// A function can take an array as its parameter.
function sumPrices(prices) {
  let total = 0;
  for (const price of prices) {
    total += price;
  }
  return total;
}

const order = [350, 120, 80];
console.log(`Order total: KES ${sumPrices(order)}`);
console.log(`Lunch total: KES ${sumPrices([250, 250])}`);

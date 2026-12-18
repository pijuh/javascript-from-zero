function tipFor(amount, percent) {
  return (amount * percent) / 100;
}

const tip = tipFor(350, 10);
console.log(`Tip: KES ${tip}`);
console.log(tipFor(1200, 15));

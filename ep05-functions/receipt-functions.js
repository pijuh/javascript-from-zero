// Seeker Cafe receipt, now with functions. Prices are in KES.
function tipFor(amount, percent) {
  return (amount * percent) / 100;
}

function printLine(label, amount) {
  console.log(`${label}: KES ${amount}`);
}

const chai = 350;
const mandazi = 120;
const subtotal = chai + mandazi;
const tip = tipFor(subtotal, 10);

printLine("Chai", chai);
printLine("Mandazi", mandazi);
printLine("Tip", tip);
printLine("Total", subtotal + tip);

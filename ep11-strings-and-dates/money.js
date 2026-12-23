const bill = 1000;
const share = bill / 3;

console.log(share);
console.log(share.toFixed(2));
console.log(0.1 + 0.2);

const kes = new Intl.NumberFormat("en-KE", { style: "currency", currency: "KES" });
console.log(kes.format(bill));

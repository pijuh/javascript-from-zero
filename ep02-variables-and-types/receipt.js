const shopName = "Seeker Cafe";
const customer = "Wanjiku";
const item = "Chai and mandazi";
const price = 350;
const tipRate = 0.1;
let isPaid = false;

const tip = price * tipRate;
const total = price + tip;

console.log(`--- ${shopName} ---`);
console.log(`Customer: ${customer}`);
console.log(`Item: ${item}`);
console.log(`Price: KES ${price}`);
console.log(`Tip: KES ${tip}`);
console.log(`Total: KES ${total}`);
console.log(`Paid: ${isPaid}`);

isPaid = true;
console.log(`Paid: ${isPaid}`);

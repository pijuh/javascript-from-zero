const order = { customer: "Wanjiku", items: ["Chai", "Mandazi"], total: 470, paid: false };

const text = JSON.stringify(order);
console.log(text);
console.log(typeof text);

console.log(JSON.stringify(order, null, 2));

const back = JSON.parse(text);
console.log(back.items[1], back.total + 30);

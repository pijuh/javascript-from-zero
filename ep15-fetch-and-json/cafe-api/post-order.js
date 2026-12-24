const order = { customer: "Otieno", items: ["Chai"], total: 350 };

const res = await fetch("http://localhost:3000/orders", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(order),
});

console.log(res.status);
console.log(await res.json());

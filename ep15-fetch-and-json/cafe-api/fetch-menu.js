const res = await fetch("http://localhost:3000/menu");
console.log(res.status, res.headers.get("content-type"));

const menu = await res.json();
for (const item of menu) {
  console.log(item.name.padEnd(10, ".") + String(item.price).padStart(6));
}

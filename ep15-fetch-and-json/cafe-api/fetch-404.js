const res = await fetch("http://localhost:3000/menus");
console.log("status:", res.status, "ok:", res.ok);

const menu = await res.json();
console.log(menu);

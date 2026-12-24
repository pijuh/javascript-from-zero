async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status} for ${url}`);
  }
  return res.json();
}

try {
  const menu = await getJSON("http://localhost:3000/menu");
  console.log("Menu has", menu.length, "items");
  await getJSON("http://localhost:3000/menus");
} catch (err) {
  console.log(err.message);
}

try {
  await getJSON("http://localhost:3001/menu");
} catch (err) {
  console.log(err.message, "-", err.cause.code);
}

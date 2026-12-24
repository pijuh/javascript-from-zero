import { readFile } from "node:fs/promises";

try {
  const text = await readFile("orders.json", "utf8");
  console.log("Orders file has", text.length, "characters");
} catch (err) {
  console.log("Could not read orders:", err.message);
}

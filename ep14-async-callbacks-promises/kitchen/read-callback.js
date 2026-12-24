import { readFile } from "node:fs";

readFile("orders.json", "utf8", (err, text) => {
  if (err) {
    console.log("Could not read orders:", err.message);
    return;
  }
  console.log("Orders file has", text.length, "characters");
});

readFile("missing.json", "utf8", (err, text) => {
  if (err) {
    console.log("Could not read orders:", err.message);
    return;
  }
  console.log(text);
});

console.log("Reading files...");

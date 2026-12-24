import { menu, findItem } from "./menu.js";
import formatLine from "./format.js";

for (const item of menu) {
  console.log(formatLine(item));
}
console.log("Samosa costs", findItem("Samosa").price);

import { cook } from "./cook.js";

const message = cook("Chai", 300);
console.log("Message:", message);
console.log("Shouting:", String(message).toUpperCase());

const menu = ["Chai", "Mandazi", "Samosa", "Chapati"];
const typed = "cha";

console.log("Chai" === "chai");
const matches = menu.filter((item) => item.toLowerCase().includes(typed.toLowerCase()));
console.log(matches);

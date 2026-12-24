export const menu = [
  { name: "Chai", price: 350 },
  { name: "Mandazi", price: 120 },
  { name: "Samosa", price: 80 },
];

export function findItem(name) {
  return menu.find((item) => item.name === name);
}

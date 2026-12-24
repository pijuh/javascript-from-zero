export default function formatLine(item) {
  return item.name.padEnd(10, ".") + String(item.price).padStart(6);
}

// Mistake: the submit handler below has no event.preventDefault().
const items = [
  { name: "Chai", price: 350 },
  { name: "Mandazi", price: 120 },
];

const list = document.querySelector("#items");
const totalText = document.querySelector("#total");

function render() {
  list.textContent = "";
  let total = 0;
  for (const item of items) {
    const li = document.createElement("li");
    li.textContent = `${item.name}: KES ${item.price}`;
    list.append(li);
    total += item.price;
  }
  totalText.textContent = `Total: KES ${total}`;
}

function addSamosa() {
  items.push({ name: "Samosa", price: 80 });
  render();
}

document.querySelector("#add").addEventListener("click", addSamosa);

document.querySelector("#name").addEventListener("input", (event) => {
  const name = event.target.value;
  document.querySelector("#customer").textContent = `Receipt for ${name || "guest"}`;
});

document.querySelector("#request-form").addEventListener("submit", (event) => {
  const request = document.querySelector("#request");
  document.querySelector("#saved").textContent = `Last request: ${request.value}`;
  request.value = "";
});

render();

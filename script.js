
let products = [
  {
    name: "The Little Prince",
    category: "Books",
    price: 0,
    description: "A classic story book",
    emoji: "📚"
  },
  {
    name: "Canvas Tote Bag",
    category: "Fashion",
    price: 180,
    description: "Reusable everyday bag",
    emoji: "👜"
  },
  {
    name: "Wireless Headphones",
    category: "Electronics",
    price: 450,
    description: "Good condition",
    emoji: "🎧"
  },
  {
    name: "Plant Pot",
    category: "Lifestyle",
    price: 0,
    description: "Ceramic plant pot",
    emoji: "🪴"
  }
];

let currentCategory = "All";

function renderProducts() {
  const list = document.getElementById("product-list");
  const keyword = document.getElementById("search")
    .value.toLowerCase();

  const filtered = products.filter(product => {
    const matchCategory =
      currentCategory === "All" ||
      product.category === currentCategory;

    const matchKeyword =
      product.name.toLowerCase().includes(keyword);

    return matchCategory && matchKeyword;
  });

  list.innerHTML = "";

  filtered.forEach((product, index) => {
    const card = document.createElement("div");
    card.className = "product-card";

    const emoji = document.createElement("div");
    emoji.className = "emoji";
    emoji.textContent = product.emoji;

    const title = document.createElement("h3");
    title.textContent = product.name;

    const category = document.createElement("p");
    category.textContent = product.category;

    const description = document.createElement("p");
    description.textContent = product.description;

    const price = document.createElement("p");
    price.textContent = product.price > 0
      ? "NT$ " + product.price
      : "Exchange";

    const action = document.createElement("button");
    action.textContent = product.price > 0
      ? "Buy / Exchange"
      : "Request Exchange";

    action.addEventListener("click", () => {
      alert("You selected: " + product.name);
    });

    card.append(emoji, title, category,
      description, price, action);

    list.appendChild(card);
  });
}

function filterCategory(category) {
  currentCategory = category;
  renderProducts();
}

function showForm() {
  document.getElementById("item-dialog").showModal();
}

function closeForm() {
  document.getElementById("item-dialog").close();
}

document.getElementById("item-form")
  .addEventListener("submit", function(event) {
    event.preventDefault();

    const data = new FormData(this);

    const newProduct = {
      name: data.get("name"),
      category: data.get("category"),
      price: Number(data.get("price")) || 0,
      description: data.get("description") || "Pre-loved item",
      emoji: "📦"
    };

    products.push(newProduct);

    this.reset();
    closeForm();
    renderProducts();

    alert("Your item has been added!");
  });

renderProducts();

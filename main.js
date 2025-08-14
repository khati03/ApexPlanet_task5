const products = [
  {
    id: 1,
    name: "Classic White T-Shirt",
    category: "Clothing",
    price: 399,
    desc: "Comfort cotton tee",
    image: "./product1.jpg",
  },
  {
    id: 2,
    name: "Blue Denim Jeans",
    category: "Clothing",
    price: 999,
    desc: "Slim fit jeans",
    image: "./product2.jpg",
  },
  {
    id: 3,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 2499,
    desc: "Noise cancelling",
    image: "./product3.jpg",
  },
  {
    id: 4,
    name: "Smart Watch",
    category: "Electronics",
    price: 4999,
    desc: "Fitness & notifications",
    image: "./product4.jpg",
  },
  {
    id: 5,
    name: "Espresso Mug",
    category: "Home",
    price: 299,
    desc: "Ceramic heavy mug",
    image: "./product5.jpg",
  },
  {
    id: 6,
    name: "Desk Lamp",
    category: "Home",
    price: 899,
    desc: "LED adjustable lamp",
    image: "./product6.jpg",
  },
  {
    id: 7,
    name: "Sneakers",
    category: "Footwear",
    price: 1999,
    desc: "Casual sneakers",
    image: "./product7.jpg",
  },
  {
    id: 8,
    name: "Backpack",
    category: "Accessories",
    price: 1499,
    desc: "Travel backpack 20L",
    image: "./product8.jpg",
  },
  {
    id: 9,
    name: "Sunglasses",
    category: "Accessories",
    price: 799,
    desc: "UV400 protection",
    image: "./product9.jpg",
  },
  {
    id: 10,
    name: "Notebook",
    category: "Stationery",
    price: 129,
    desc: "Hardcover notebook 200pp",
    image: "./product10.jpg",
  },
  {
    id: 11,
    name: "Red T-Shirt",
    category: "Clothing",
    price: 499,
    image: "./product11.jpg",
  },
  {
    id: 12,
    name: "Blue Jeans",
    category: "Clothing",
    price: 999,
    image: "./product12.jpg",
  },
  {
    id: 13,
    name: "Smartphone",
    category: "Electronics",
    price: 15000,
    image: "./product13.jpg",
  },
  {
    id: 14,
    name: "Headphones",
    category: "Electronics",
    price: 1999,
    image: "./product14.jpg",
  },
  {
    id: 15,
    name: "Coffee Mug",
    category: "Home",
    price: 299,
    image: "./product15.jpg",
  },
  {
    id: 16,
    name: "Wrist Watch",
    category: "Accessories",
    price: 1499,
    image: "./product16.jpg",
  },
  {
    id: 17,
    name: "Sports Shoes",
    category: "Footwear",
    price: 2499,
    image: "./product17.jpg",
  },
  {
    id: 18,
    name: "Backpack",
    category: "Bags",
    price: 899,
    image: "./product18.jpg",
  },
  {
    id: 19,
    name: "Sunglasses",
    category: "Accessories",
    price: 699,
    image: "./product19.jpg",
  },
  {
    id: 20,
    name: "Gaming Mouse",
    category: "Electronics",
    price: 1299,
    image: "./product20.jpg",
  },
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productsContainer = document.getElementById("products");
const categoryFilter = document.getElementById("categoryFilter");
const searchInput = document.getElementById("search");
const cartCount = document.getElementById("cartCount");
const cartSidebar = document.getElementById("cartSidebar");
const closeCart = document.getElementById("closeCart");
const cartToggle = document.getElementById("cartToggle");
const cartItemsContainer = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const clearCartBtn = document.getElementById("clearCart");
const toast = document.getElementById("toast");

function renderProducts(items) {
  productsContainer.innerHTML = "";
  items.forEach((p) => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    productsContainer.appendChild(div);
  });
}

function populateCategories() {
  const categories = ["all", ...new Set(products.map((p) => p.category))];
  categories.forEach((cat) => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categoryFilter.appendChild(option);
  });
}

function filterProducts() {
  const searchVal = searchInput.value.toLowerCase();
  const categoryVal = categoryFilter.value;
  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchVal) &&
      (categoryVal === "all" || p.category === categoryVal)
  );
  renderProducts(filtered);
}

function addToCart(id) {
  const product = products.find((p) => p.id === id);
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
  showToast(`${product.name} added to cart`);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}

function updateCart() {
  cartCount.textContent = cart.length;
  cartItemsContainer.innerHTML = "";
  let total = 0;
  cart.forEach((item, index) => {
    total += item.price;
    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <span>${item.name}</span>
      <span>₹${item.price}</span>
      <button onclick="removeFromCart(${index})">X</button>
    `;
    cartItemsContainer.appendChild(div);
  });
  cartTotal.textContent = total.toFixed(2);
}

function showToast(msg) {
  toast.textContent = msg;
  toast.style.display = "block";
  setTimeout(() => {
    toast.style.display = "none";
  }, 2000);
}

searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);

cartToggle.addEventListener("click", () => {
  cartSidebar.classList.add("open");
});

closeCart.addEventListener("click", () => {
  cartSidebar.classList.remove("open");
});

clearCartBtn.addEventListener("click", () => {
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
});

populateCategories();
renderProducts(products);
updateCart();

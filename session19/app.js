const products = [
  {
    id: 1,
    name: "Tai nghe Bluetooth TWS",
    price: 320000,
    image:
      "https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/t/a/tai-nghe-chup-tai-sony-wh-1000xm6-_9_.png",
    description: "Chống ồn nhẹ, pin 20h, kết nối ổn định.",
  },
  {
    id: 2,
    name: "Bàn phím cơ 87 phím",
    price: 790000,
    image:
      "https://www.tncstore.vn/media/product/7539-346056803_570138985219691_723473.jpg",
    description: "Switch blue, led trắng, gõ sướng tay.",
  },
  {
    id: 3,
    name: "Chuột không dây công thái học",
    price: 450000,
    image:
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=1200&q=60",
    description: "Thiết kế ergonomic, sạc USB-C.",
  },
  {
    id: 4,
    name: "USB 64GB",
    price: 120000,
    image:
      "https://cdn.tgdd.vn/Products/Images/75/328891/usb-3-2-64gb-kingston-datatraveler-exodia-onyx-2-750x500.jpg",
    description: "Nhỏ gọn, tốc độ đọc/ghi ổn định.",
  },
  {
    id: 5,
    name: "Đế tản nhiệt laptop",
    price: 210000,
    image:
      "https://cdn.tgdd.vn/hoi-dap/640046/cach-chon-de-tan-nhiet-tot-cho-laptop-hp-13-800x450.jpg",
    description: "2 quạt gió, đỡ mỏi cổ tay.",
  },
  {
    id: 6,
    name: "Cáp sạc Type-C 1m",
    price: 80000,
    image:
      "https://product.hstatic.net/200000460953/product/h96fab2e3ffc5457da7fc2319a9580f69j.jpg_960x960_3d4589616790429db8d678262ca99643.jpg",
    description: "Bọc dù, hỗ trợ sạc nhanh.",
  },
];

let STORAGE_KEY = "cart_data";
let cart = {};
let productsGridEl = document.getElementById("products-grid");
let productsEmptyEl = document.getElementById("products-empty");
let productCountBadgeEl = document.getElementById("product-count-badge");
let cartTbodyEl = document.getElementById("cart-tbody");
let cartEmptyEl = document.getElementById("cart-empty");
let cartLinesBadgeEl = document.getElementById("cart-lines-badge");
let cartQtyBadgeEl = document.getElementById("cart-qty-badge");
let statLinesEl = document.getElementById("stat-lines");
let statQtyEl = document.getElementById("stat-qty");
let statTotalEl = document.getElementById("stat-total");
let clearCartBtn = document.getElementById("clear-cart-btn");

function formatMoney(number) {
  return number.toLocaleString("vi-VN") + " VNĐ";
}

function loadCart() {
  let data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    cart = JSON.parse(data);
  } else {
    cart = {};
  }
}

function saveCart() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

function renderProducts() {
  productCountBadgeEl.innerText = products.length + " sản phẩm";
  if (products.length === 0) {
    productsEmptyEl.classList.remove("hidden");
    return;
  }
  productsEmptyEl.classList.add("hidden");
  let html = "";
  for (let i = 0; i < products.length; i++) {
    html += `
      <div class="card">
        <div class="card-img">
          <img src="${products[i].image}" />
        </div>
        <div class="card-body">
          <h3>${products[i].name}</h3>
          <p>${products[i].description}</p>
          <div class="card-footer">
            <span>${formatMoney(products[i].price)}</span>
            <button onclick="addToCart(${products[i].id})">
              Thêm vào giỏ
            </button>
          </div>
        </div>
      </div>
    `;
  }

  productsGridEl.innerHTML = html;
}

function getCartItems() {
  let arr = [];
  for (let key in cart) {
    arr.push(cart[key]);
  }
  return arr;
}

function findProduct(productId) {
  for (let i = 0; i < products.length; i++) {
    if (products[i].id === productId) {
      return products[i];
    }
  }
  return null;
}

function renderCart() {
  let items = getCartItems();
  cartTbodyEl.innerHTML = "";
  if (items.length === 0) {
    cartEmptyEl.classList.remove("hidden");
  } else {
    cartEmptyEl.classList.add("hidden");
  }
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    let product = findProduct(items[i].productId);
    if (!product) continue;
    let lineTotal = product.price * items[i].quantity;
    total += lineTotal;
    let row = document.createElement("tr");
    row.innerHTML = `
      <td>${product.name}</td>
      <td class="right">${formatMoney(product.price)}</td>
      <td class="center">
        <button onclick="decrease(${product.id})">-</button>
        ${items[i].quantity}
        <button onclick="increase(${product.id})">+</button>
      </td>
      <td class="right">${formatMoney(lineTotal)}</td>
      <td class="center">
        <button onclick="removeItem(${product.id})">Xóa</button>
      </td>
    `;
    cartTbodyEl.appendChild(row);
  }
  updateStats(items, total);
}

function updateStats(items, total) {
  let lines = items.length;
  let quantity = 0;
  for (let i = 0; i < items.length; i++) {
    quantity += items[i].quantity;
  }
  cartLinesBadgeEl.innerText = lines + " dòng";
  cartQtyBadgeEl.innerText = quantity + " món";
  statLinesEl.innerText = lines;
  statQtyEl.innerText = quantity;
  statTotalEl.innerText = formatMoney(total);
}

function addToCart(productId) {
  let key = productId + "";
  if (!cart[key]) {
    cart[key] = { productId: productId, quantity: 1 };
  } else {
    cart[key].quantity++;
  }
  saveCart();
  renderCart();
}

function increase(productId) {
  let key = productId + "";
  if (cart[key]) {
    cart[key].quantity++;
  }
  saveCart();
  renderCart();
}

function decrease(productId) {
  let key = productId + "";
  if (!cart[key]) return;
  cart[key].quantity--;
  if (cart[key].quantity <= 0) {
    delete cart[key];
  }
  saveCart();
  renderCart();
}

function removeItem(productId) {
  let ok = confirm("Xóa sản phẩm này?");
  if (!ok) return;
  delete cart[productId + ""];
  saveCart();
  renderCart();
}

function clearCart() {
  let ok = confirm("Xóa toàn bộ giỏ hàng?");
  if (!ok) return;
  cart = {};
  saveCart();
  renderCart();
}
clearCartBtn.onclick = function () {
  clearCart();
};
loadCart();
renderProducts();
renderCart();
function open_close_cart() {
  document.getElementById("cart")?.classList.toggle("active");
}

function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.find(item => item.id === product.id)) return;

  cart.push({ ...product, quantity: 1 });
  localStorage.setItem("cart", JSON.stringify(cart));

  updateCart();
  updateButtonsState(product.id, true);
}

function updateCart() {
  const container = document.getElementById("cart_items");
  if (!container) return;

  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  let totalPrice = 0;
  let totalCount = 0;

  container.innerHTML = "";

  cart.forEach((item, index) => {
    totalPrice += item.price * item.quantity;
    totalCount += item.quantity;

    container.innerHTML += `
      <div class="item_cart">
        <div class="img">
          <img src="${item.img}" alt="">
        </div>

        <div class="content">
          <h4>${item.name}</h4>

          <div class="price_cart_item">
            ${item.price * item.quantity} EGP
          </div>

          <div class="quantity_control">
            <span class="decrease" onclick="changeQuantity(${index},-1)">-</span>
            <span class="quantity">${item.quantity}</span>
            <span class="increase" onclick="changeQuantity(${index},1)">+</span>
          </div>
        </div>

        <span class="delete_item" onclick="removeFromCart(${index})">
          <i class="fa-solid fa-trash-can"></i>
        </span>
      </div>
    `;
  });

  document.querySelector(".price_cart_total").innerText = `${totalPrice} EGP`;
  document.querySelectorAll(".Count_item_cart, .count_item_header")
    .forEach(el => el.innerText = totalCount);
}

// ================= تغيير الكمية =================
function changeQuantity(index, value) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart[index].quantity += value;
  if (cart[index].quantity < 1) cart[index].quantity = 1;

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}

// ================= حذف منتج =================
function removeFromCart(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const removed = cart.splice(index, 1)[0];

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
  updateButtonsState(removed.id, false);
}

// ================= حالة زر الإضافة =================
function updateButtonsState(productId, added) {
  document
    .querySelectorAll(`.market[data-id="${productId}"]`)
    .forEach(btn => btn.classList.toggle("active", added));
}

// ================= Event Delegation (للـ Swiper + HTML) =================
document.addEventListener("click", e => {
  const btn = e.target.closest(".market");
  if (!btn) return;

  // لو متضاف خلاص
  if (btn.classList.contains("active")) return;

  const productEl = btn.closest(".product");
  if (!productEl) return;

  const product = {
    id: Number(btn.dataset.id),
    name: productEl.querySelector(".name_product a")?.innerText || "",
    price: Number(
      productEl.querySelector(".price span")?.innerText.replace(" EGP", "") || 0
    ),
    old_price: Number(
      productEl.querySelector(".old_price")?.innerText.replace(" EGP", "") || 0
    ),
    img: productEl.querySelector("img")?.src || ""
  };

  addToCart(product);
});

// ================= عند تحميل الصفحة =================
document.addEventListener("DOMContentLoaded", () => {
  updateCart();

  // تفعيل الأزرار للمنتجات الموجودة في الكارت
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.forEach(item => updateButtonsState(item.id, true));
});
// ================= Favourite Toggle =================
let favouriteCount = Number(localStorage.getItem("favouriteCount")) || 0;
const favCounter = document.querySelector(".count_favourite");

// تحديث العداد عند التحميل
if (favCounter) favCounter.innerText = favouriteCount;

document.addEventListener("click", e => {
  const heart = e.target.closest(".icon_product");
  if (!heart) return;

  // لو كان مضاف → شيل
  if (heart.classList.contains("active")) {
    heart.classList.remove("active");
    favouriteCount--;
  } 
  // لو مش مضاف → ضيف
  else {
    heart.classList.add("active");
    favouriteCount++;
  }

  // حماية من السالب
  if (favouriteCount < 0) favouriteCount = 0;

  // تحديث العداد
  favCounter.innerText = favouriteCount;
  localStorage.setItem("favouriteCount", favouriteCount);
});

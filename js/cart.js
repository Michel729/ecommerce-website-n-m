
var cart = document.querySelector('.cart');

function open_close_cart() {
    const cart = document.getElementById('cart');
    cart.classList.toggle('active');}


fetch('products.json')
.then(response => response.json())
.then(data => {
    
    const addToCartButtons = document.querySelectorAll(".market")

    addToCartButtons.forEach(button =>{
        button.addEventListener("click", (event) => {
            const productId = event.target.getAttribute('data-id')
            const selcetedProduct = data.find(product => product.id == productId)
            

            addToCart(selcetedProduct)

            const allMatchingButtons = document.querySelectorAll(`.btn_add_cart[data-id="${productId}"]`)

            allMatchingButtons.forEach(btn =>{
                btn.classList.add("active")
                btn.innerHTML = `      <i class="fa-solid fa-cart-shopping"></i> Item in cart`
            })
        })
    })
  })
  function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Check if product already in cart to increase quantity
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
}

function updateCart() {
     const Checkout_items =document.getElementById("Checkout_items");
    const cartItemsContainer = document.getElementById("cart_items");
    if (!cartItemsContainer) return;

    const cart = JSON.parse(localStorage.getItem('cart')) || [];

    let total_Price = 0;
    let total_count = 0;

    cartItemsContainer.innerHTML = "";

    cart.forEach((item, index) => {
        let total_Price_item = item.price * item.quantity;
        total_Price += total_Price_item;
        total_count += item.quantity;

        cartItemsContainer.innerHTML += `
            <div class="item_cart">
                <img src="${item.img}" alt="">
                <div class="content">
                    <h4>${item.name}</h4>
                    <p class="price_cart_item">$${total_Price_item}</p>
                    <div class="quantity_control">
                        <button class="decrease_quantity" data-index=${index}>-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="Increase_quantity" data-index=${index}>+</button>
                    </div>
                </div>
                <button class="delete_item" data-index="${index}"><i class="fa-solid fa-trash-can"></i></button>
            </div>
        `;
if (Checkout_items) {
    Checkout_items.innerHTML = ""; // امسح القديم قبل الإضافة
    cart.forEach((item, index) => {
        Checkout_items.innerHTML += `
        <div class="item_cart">
            <div class="image_name">
                <img src="${item.img}" alt="">
                <div class="content">
                    <h4>${item.name}</h4>
                    <div class="price_cart">$${item.price * item.quantity}</div>
                    <div class="quantity_control">
                        <button class="decrease_quantity" data-index="${index}">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="increase_quantity" data-index="${index}">+</button>
                    </div>
                </div>
            </div>
            <button class="delete_item" data-index="${index}"><i class="fa-solid fa-trash-can"></i></button>
        </div>
        `;
    });
}


    });

    const price_cart_total = document.querySelector('.price_cart_total');
    const count_item_cart = document.querySelector('.Count_item_cart');
    const count_item_header = document.querySelector('.count_item_header');

    if (price_cart_total) price_cart_total.innerHTML = `$ ${total_Price}`;
    if (count_item_cart) count_item_cart.innerHTML = total_count;
    if (count_item_header) count_item_header.innerHTML = total_count;

    // Quantity buttons
    document.querySelectorAll(".Increase_quantity").forEach(button => {
        button.addEventListener("click", (event) => {
            const itemIndex = event.target.getAttribute("data-index");
            increaseQuantity(itemIndex);
        });
    });

    document.querySelectorAll(".decrease_quantity").forEach(button => {
        button.addEventListener("click", (event) => {
            const itemIndex = event.target.getAttribute("data-index");
            decreaseQuantity(itemIndex);
        });
    });

    document.querySelectorAll('.delete_item').forEach(button => {
        button.addEventListener('click', (event) => {
            const itemIndex = event.target.closest('button').getAttribute('data-index');
            removeFromCart(itemIndex);
        });
    });
}

function increaseQuantity(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart[index].quantity += 1;
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
}

function decreaseQuantity(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart[index].quantity > 1) {
        cart[index].quantity -= 1;
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
}

function removeFromCart(index) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const removed = cart.splice(index, 1)[0];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
    updateButoonsState(removed.id);
}

function updateButoonsState(productId) {
    const allMatchingButtons = document.querySelectorAll(`.btn_add_cart[data-id="${productId}"]`);
    allMatchingButtons.forEach(button => {
        button.classList.remove('active');
        button.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> add to cart`;
    });
}

// Ensure updateCart is called after DOM is ready
document.addEventListener("DOMContentLoaded", function () {
    updateCart();
});
// ======= checkout.js =======
document.addEventListener("DOMContentLoaded", function () {
    const Checkout_items = document.getElementById("Checkout_items");

    // دالة تحديث صفحة الـ checkout
    function updateCheckout() {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        let totalPrice = 0;

        if (!Checkout_items) return;
        Checkout_items.innerHTML = ""; // مسح العناصر القديمة

        // إنشاء كل عنصر في checkout
        cart.forEach((item, index) => {
            const totalItemPrice = item.price * item.quantity;
            totalPrice += totalItemPrice;

            Checkout_items.innerHTML += `
                <div class="item_cart">
                    <div class="image_name">
                        <img src="${item.img}" alt="${item.name}">
                        <div class="content">
                            <h4>${item.name}</h4>
                            <div class="price_cart">$${totalItemPrice.toFixed(2)}</div>
                            <div class="quantity_control">
                                <button class="decrease_quantity" data-index="${index}">-</button>
                                <span class="quantity">${item.quantity}</span>
                                <button class="increase_quantity" data-index="${index}">+</button>
                            </div>
                        </div>
                    </div>
                    <button class="delete_item" data-index="${index}"><i class="fa-solid fa-trash-can"></i></button>
                </div>
            `;
        });

        // تحديث السعر الإجمالي في العنصر subtotal_checkout
        const subtotalElement = document.querySelector(".subtotal_checkout");
        if (subtotalElement) subtotalElement.innerHTML = `${totalPrice.toFixed(2)}EGP`;

        // ربط أزرار الزيادة
        document.querySelectorAll(".increase_quantity").forEach(button => {
            button.addEventListener("click", (event) => {
                const index = event.target.getAttribute("data-index");
                changeQuantity(index, 1);
            });
        });

        // ربط أزرار النقصان
        document.querySelectorAll(".decrease_quantity").forEach(button => {
            button.addEventListener("click", (event) => {
                const index = event.target.getAttribute("data-index");
                changeQuantity(index, -1);
            });
        });

        // ربط أزرار الحذف
        document.querySelectorAll(".delete_item").forEach(button => {
            button.addEventListener("click", (event) => {
                const index = event.target.closest('button').getAttribute('data-index');
                removeFromCart(index);
            });
        });
    }

    // دالة لتغيير الكمية
    function changeQuantity(index, delta) {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        if (delta === -1 && cart[index].quantity <= 1) return; // منع النقصان تحت 1
        cart[index].quantity += delta;
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCheckout();
    }

    // دالة حذف عنصر من العربة
    function removeFromCart(index) {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCheckout();
    }

    // تنفيذ التحديث أول مرة عند تحميل الصفحة
    updateCheckout();
});
let Check = document.getElementById("checkout");
Check.addEventListener("click",() =>{
  window.location.href="checkout.html";
}

);
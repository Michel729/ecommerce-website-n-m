document.addEventListener("DOMContentLoaded", function () {

  // سلايدر الهيدر
  new Swiper(".mySwiper", {
    loop: true,
    direction: "horizontal",
    autoplay: { delay: 3000, disableOnInteraction: false },
    pagination: { el: ".swiper-pagination", clickable: true, dynamicBullets: true },
  });

  // جلب المنتجات
  fetch("products.json")
    .then(response => response.json())
    .then(data => {
      const swiperWrapper = document.querySelector("#swiper_silver .swiper-wrapper");

      swiperWrapper.innerHTML = data
        .filter(p => p.catetory === "electronics" && p.old_price)
        .map(p => {
          const discountPercent = Math.round(((p.old_price - p.price) / p.old_price) * 100);
          return `
            <div class="swiper-slide">
              <div class="product">
                <span class="sale_present">${discountPercent}%</span>
                <div class="img_product">
                  <a href="#"><img src="${p.img}" alt="${p.name}" onerror="this.src='img/placeholder.jpg'"></a>
                </div>
                <div class="name_product"><p><a href="#">${p.name}</a></p></div>
                <div class="price">
                  <p><span>${p.price} EGP</span></p>
                  <p class="old_price">${p.old_price} EGP</p>
                </div>
                <div class="icons">
                  <span class="market" data-id="${p.id}"><i class="fa-solid fa-cart-shopping"></i></span>
                </div>
              </div>
            </div>
          `;
        }).join("");

      // تفعيل السلايدر مع breakpoints للمتجاوبة
      new Swiper("#swiper_silver", {
        slidesPerView: 4,
        spaceBetween: 20,
        loop: true,
        pagination: { el: ".swiper-pagination", clickable: true },
        navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
        breakpoints: {
          1024: { slidesPerView: 4 },  // شاشات كبيرة
          768: { slidesPerView: 2 },   // تابلت وهواتف كبيرة
          0: { slidesPerView: 2 }      // موبايلات عادية وصغيرة
        }
      });
    })
    .catch(error => console.error("Error loading products:", error));
});


fetch('products.json')
.then(response=>response.json())
.then(data=>{
 addToCartButtons= document.querySelectorAll('.market')
 

addToCartButtons.forEach(button => {

  button.addEventListener("click",(Event)=>{
  const productid = Event.target.getAttribute(data-id)
const selcetedProduct =data.find(product =>product.id==productid)
addToCart(selcetedProduct)
  }
  )
 

  
}
)

})
function addToCart (addToCart) {
  console.log(addToCart)
}

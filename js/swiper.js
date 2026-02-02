document.addEventListener('DOMContentLoaded', function () {
  const swiperWrapper = document.querySelector("#swiper_items_sale .swiper-wrapper");
  const slides = swiperWrapper ? swiperWrapper.children.length : 0;

  const slidesToShow = Math.min(slides, 4);

  const swiperProducts = new Swiper("#swiper_items_sale", {
    loop: slides > slidesToShow,
    slidesPerView: slidesToShow,
    spaceBetween: 20,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      1024: { slidesPerView: Math.min(slides, 4), spaceBetween: 20 },
      768: { slidesPerView: Math.min(slides, 2), spaceBetween: 20 },
      0: { slidesPerView: 1.5, spaceBetween: 15 }  // الموبايل: الكرت أعرض
    },
  });
});

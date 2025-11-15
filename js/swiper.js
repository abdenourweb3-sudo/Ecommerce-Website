// swiper slide products 
const productSlides = document.querySelectorAll(".slide_product .swiper-slide").length;

var swiperProducts = new Swiper(".slide_product", {
  slidesPerView: 5,
  spaceBetween: 20,
  autoplay: {
    delay: 2500
  },
  navigation:{
    nextEl:".swiper-button-next",
    prevEl:".swiper-button-prev"
  },
  loop: productSlides > 5,  // ✅ loop فقط لو عدد العناصر أكبر من 5

  breakpoints:{
    1200:{
      slidesPerView:5,
      spaceBetween:20
    },
    1000:{
      slidesPerView:4,
      spaceBetween:20
    },
    700:{
      slidesPerView:3,
      spaceBetween:15
    },
    0:{
      slidesPerView:2,
      spaceBetween:10
    }
  } 
});

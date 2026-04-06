const swHero = new Swiper(".sw-hero", {
  centeredSlides: true,
  loop: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    prevEl: ".prev-btn",
    nextEl: ".next-btn",
  },
});

//

const swWl = new Swiper(".sw-wl", {
  slidesPerView: 5,
  spaceBetween: 0,
  loop: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
});

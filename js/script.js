//
//
// header nav
const menuLinks = document.querySelectorAll(".main-menu a");
const megaMenu = document.querySelector(".mega-menu");
const megaContents = document.querySelectorAll(".mega-content");
const closeBtn = document.querySelector(".mega-close-btn");

// 메뉴 클릭
menuLinks.forEach((menu) => {
  menu.addEventListener("click", (e) => {
    e.preventDefault();

    const target = menu.dataset.menu;

    // data-menu 없는 경우 (O'PEN is 같은거)
    if (!target) return;

    // mega-menu 열기
    megaMenu.style.height = "300px"; // 원하는 높이로 조절

    // 기존 active 제거
    megaContents.forEach((content) => {
      content.classList.remove("active");
    });

    // 해당 메뉴만 active
    const activeContent = document.getElementById(target);
    if (activeContent) {
      activeContent.classList.add("active");
    }
  });
});

// 닫기 버튼
closeBtn.addEventListener("click", () => {
  megaMenu.style.height = "0";

  megaContents.forEach((content) => {
    content.classList.remove("active");
  });
});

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

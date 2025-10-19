// слайдер info
if (window.innerWidth <= 1439) {
  const mobdel = document.querySelectorAll(".mobdel");

  mobdel.forEach((item) => {
    item.parentNode.removeChild(item);
  });

  $(".info_items").slick({
    dots: false,
    arrows: false,
    infinite: true,
    speed: 300,
    slidesToShow: 3,
    centerMode: true,
    centerPadding: "23px",
    initialSlide: 2,
    variableWidth: true,
    autoplay: true,
    autoplaySpeed: 2000,
  });
}

// Копируем меню в бургерное
const menuLinks = document.querySelectorAll(".header_menu a");
const sideMenu_links = document.querySelector(".sideMenu_links");

if (menuLinks) {
  menuLinks.forEach((item) => {
    const tempItem = item.cloneNode(true);
    sideMenu_links.appendChild(tempItem);
  });
}

// открытие меню
const burgerBtn = document.querySelector(".header_burger");
const header = document.querySelector(".header");
const menuContent = document.querySelector(".header_sideMenu");

const closeMenu = () => {
  header.classList.remove("openMenu");
  menuContent.style.maxHeight = `0px`;
  document.body.style.overflow = 'auto';
};

if (burgerBtn && header && menuContent) {
  burgerBtn.addEventListener("click", () => {
    if (header.classList.contains("openMenu")) {
      closeMenu();
    } else {
      const content = menuContent.querySelector(".header_sideMenu-content");
      header.classList.add("openMenu");
      menuContent.style.maxHeight = `${content.clientHeight + 50}px`;
      document.body.style.overflow = 'hidden';
    }
  });
}

// накладываем на кнопки событие закрытия меню
const mobileLins = sideMenu_links.querySelectorAll("a");

if (mobileLins) {
  mobileLins.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.stopPropagation();
      closeMenu();
    });
  });
}

// красивый прелодер
const loader = document.querySelector(".loader");
const content = document.querySelector(".content");

window.onload = () => {
  setTimeout(() => {
    loader.classList.add("hiding");
  }, 500);
  setTimeout(() => {
    loader.classList.add("hide");
    content.classList.add("show");
  }, 1000);
};

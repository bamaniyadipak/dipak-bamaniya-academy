/* =========================
   HOME PAGE HAMBURGER MENU
   ========================= */

const hamburger = document.getElementById("hamburger");
const sideMenu = document.getElementById("sideMenu");
const menuOverlay = document.getElementById("menuOverlay");

if (hamburger && sideMenu && menuOverlay) {
  hamburger.addEventListener("click", () => {
    sideMenu.classList.add("active");
    menuOverlay.classList.add("active");
  });

  menuOverlay.addEventListener("click", () => {
    sideMenu.classList.remove("active");
    menuOverlay.classList.remove("active");
  });
}

/* =========================
   PAGE TRANSITION ANIMATION
   ========================= */

document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("page-enter");

  requestAnimationFrame(() => {
    document.body.classList.add("page-enter-active");
  });
});

/* =========================
   ABOUT PAGE HAMBURGER
   ========================= */

document.addEventListener("DOMContentLoaded", function () {
  const aboutHamburger = document.getElementById("aboutHamburger");

  if (aboutHamburger) {
    aboutHamburger.addEventListener("click", function () {
      window.location.href = "about-menu.html";
    });
  }
});
document.addEventListener("DOMContentLoaded", function () {
  const aboutHamburger = document.getElementById("aboutHamburger");

  if (aboutHamburger) {
    aboutHamburger.addEventListener("click", function () {
      window.location.href = "about-menu.html";
    });
  }
});
function goBack() {
  window.history.back();
}
function goBack() {
  if (document.referrer !== "") {
    window.history.back();
  } else {
    window.location.href = "index.html";
  }
}
function goBack() {
  if (document.referrer !== "") {
    window.history.back();
  } else {
    window.location.href = "index.html";
  }
}

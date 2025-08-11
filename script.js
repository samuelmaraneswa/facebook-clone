const mainLeft = document.querySelector(".main-left");
const sidebarContent = document.querySelector(".sidebar-content");
const sidebarPojok = document.querySelector(".sidebar-pojok");

// Saat mouse masuk, scrollbar langsung muncul tanpa transisi
mainLeft.addEventListener("mouseenter", () => {
  sidebarPojok.style.zIndex = "-1";
  sidebarPojok.style.opacity = 0;
  sidebarPojok.style.transition = "opacity 0.1s ease";
});

// Saat mouse keluar, scrollbar perlahan menghilang
mainLeft.addEventListener("mouseleave", () => {
  sidebarPojok.style.zIndex = "1";
  sidebarPojok.style.opacity = 1;
  sidebarPojok.style.transition = "opacity 0.8s ease";
});

// sidebarPojok.addEventListener("mouseenter", () => {
//   sidebarContent.style.setProperty("--scroll-thumb-bdrcolor","rgb(226, 224, 224)");
//   sidebarContent.style.setProperty("--scroll-track-bgcolor","rgb(226, 224, 224)"); 
// }); 

// sidebarPojok.addEventListener("mouseleave", () => {
//   sidebarContent.style.setProperty("--scroll-thumb-bdrcolor","rgb(240, 242, 244)");
//   sidebarContent.style.setProperty("--scroll-track-bgcolor","rgb(240, 242, 244)"); 
// }); 

const mainRight = document.querySelector(".main-right");
const rightContent = document.querySelector(".right-content");
const rightPojok = document.querySelector(".right-pojok");

// Saat mouse masuk, scrollbar langsung muncul tanpa transisi
mainRight.addEventListener("mouseenter", () => {
  rightPojok.style.zIndex = "-1";
  rightPojok.style.opacity = 0;
  rightPojok.style.transition = "opacity 0.1s ease";
});

// Saat mouse keluar, scrollbar perlahan menghilang
mainRight.addEventListener("mouseleave", () => {
  rightPojok.style.zIndex = "1";
  rightPojok.style.opacity = 1;
  rightPojok.style.transition = "opacity 0.8s ease";
});

  
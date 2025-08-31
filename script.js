let lightMode = document.querySelector(".light-mode-icon");
let darkMode = document.querySelector(".dark-mode-icon");
let backToTop = document.querySelector(".back-to-top");

darkMode.addEventListener("click", () => {
  document.body.classList.add("dark-mode");
  lightMode.style.display = "block";
  darkMode.style.display = "none";
});
lightMode.addEventListener("click", () => {
  document.body.classList.remove("dark-mode");
  darkMode.style.display = "block";
  lightMode.style.display = "none";
});
backToTop.addEventListener("click", () => {});
window.addEventListener("scroll", () => {
  if (window.scrollY > 120) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

const header = document.querySelector(".header");
const gnb = document.querySelector(".gnb");

// let myAge = 30;
// myAge = 32;
// const myGender = "male";
// myGender = "female";

gnb.addEventListener("mouseenter", () => {
  header.classList.add("active");
  //alert("마우스 올라왔음");
});

gnb.addEventListener("mouseleave", () => {
  header.classList.remove("active");
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 0) {
    header.classList.add("on");
  } else {
    header.classList.remove("on");
  }
});
const btnLanguage = document.querySelector(".btn-language");
const language = document.querySelector(".language");

btnLanguage.addEventListener("click", () => {
  language.classList.toggle("on");
});

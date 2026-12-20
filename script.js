const navHamburger = document.querySelector('.nav_hamburger');
const navMenu = document.querySelector('.nav_menu');
const links = document.querySelectorAll('.nav_menu a');

navHamburger.addEventListener("click", () =>{
navHamburger.classList.toggle("active");
navMenu.classList.toggle("active");
});
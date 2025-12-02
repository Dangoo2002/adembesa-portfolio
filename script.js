// ----- FADE-IN PAGE LOADING EFFECT -----
document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("fade-in");
});


// ----- MOBILE NAV MENU TOGGLE -----
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}


// ----- SCROLL TO TOP BUTTON -----
let topBtn = document.getElementById("topBtn");

window.onscroll = function () {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
};

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}


// =================================
// CREATIVE NILZZ
// JAVASCRIPT INTERACTIONS
// =================================

// MOBILE MENU

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("show");

    menuToggle.textContent =
        navMenu.classList.contains("show") ? "✕" : "☰";
});

// CLOSE MENU AFTER CLICK

const navLinks = document.querySelectorAll("#nav-menu a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("show");
        menuToggle.textContent = "☰";
    });
});

// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();

// ACTIVE NAVIGATION

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", function () {

    let current = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});

// =================================
// CREATIVE NILZZ - LIGHTBOX SYSTEM
// =================================

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

const closeBtn = document.getElementById("lightbox-close");
const prevBtn = document.getElementById("lightbox-prev");
const nextBtn = document.getElementById("lightbox-next");

const counter = document.getElementById("lightbox-counter");

const portfolioImages = document.querySelectorAll(
    ".portfolio-image img"
);

let currentImage = 0;

// OPEN LIGHTBOX

function openLightbox(index) {

    currentImage = index;

    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";

    showImage();
}

// DISPLAY IMAGE

function showImage() {

    lightboxImg.src = portfolioImages[currentImage].src;

    lightboxImg.alt = portfolioImages[currentImage].alt;

    counter.textContent =
        `${currentImage + 1} / ${portfolioImages.length}`;
}

// CLOSE LIGHTBOX

function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "";

}

// NEXT IMAGE

function nextImage() {

    currentImage++;

    if (currentImage >= portfolioImages.length) {
        currentImage = 0;
    }

    showImage();
}

// PREVIOUS IMAGE

function prevImage() {

    currentImage--;

    if (currentImage < 0) {
        currentImage = portfolioImages.length - 1;
    }

    showImage();
}

// CLICK PORTFOLIO IMAGE

portfolioImages.forEach((img, index) => {

    img.addEventListener("click", () => {
        openLightbox(index);
    });

});

// BUTTON EVENTS

closeBtn.addEventListener("click", closeLightbox);

nextBtn.addEventListener("click", nextImage);

prevBtn.addEventListener("click", prevImage);

// CLOSE WHEN CLICKING BACKGROUND

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});

// KEYBOARD CONTROLS

document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        nextImage();
    }

    if (event.key === "ArrowLeft") {
        prevImage();
    }

});

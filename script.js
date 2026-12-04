document.addEventListener("DOMContentLoaded", () => {
    const slides = document.querySelectorAll(".gallery-image");
    const dots = document.querySelectorAll(".gallery-dot");

    if (slides.length === 0) return;

    let currentIndex = 0;

    function showSlide(index) {
        currentIndex = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === currentIndex);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentIndex);
        });
    }

    setInterval(() => {
        showSlide(currentIndex + 1);
    }, 3000);
});

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

music.volume = 0.15;

musicButton.addEventListener("click", async () => {
    if (music.paused) {
        try {
            await music.play();
            musicButton.textContent = "♫ توقف موسیقی";
        } catch (error) {
            musicButton.textContent = "پخش موسیقی";
        }
    } else {
        music.pause();
        musicButton.textContent = "♫ پخش موسیقی";
    }
});

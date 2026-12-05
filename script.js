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

/* ==============================
   LUXURY SCROLL REVEAL
============================== */

document.addEventListener("DOMContentLoaded", function () {

    const sections = document.querySelectorAll(
        ".hero, .about, .content-section, footer"
    );

    // اگر مرورگر از انیمیشن پشتیبانی نکند
    if (!("IntersectionObserver" in window)) {
        sections.forEach(section => {
            section.classList.add("is-visible");
        });
        return;
    }

    // نمایش مستقیم در صورت فعال بودن کاهش حرکت
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        sections.forEach(section => {
            section.classList.add("is-visible");
        });
        return;
    }

    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        }
    );

    sections.forEach(section => {
        observer.observe(section);
    });

});

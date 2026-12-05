document.addEventListener("DOMContentLoaded", () => {
    // GALLERY
    const gallery = document.querySelector(".gallery-section");
    const slides = Array.from(document.querySelectorAll(".gallery-image"));
    const dots = Array.from(document.querySelectorAll(".gallery-dot"));
    const previousButton = document.querySelector(".gallery-arrow.prev");
    const nextButton = document.querySelector(".gallery-arrow.next");
    const counter = document.querySelector(".gallery-counter");

    let currentIndex = 0;
    let galleryTimer = null;

    function showSlide(index) {
        if (!slides.length) return;

        currentIndex = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            const active = i === currentIndex;
            slide.classList.toggle("active", active);
            slide.setAttribute("aria-hidden", String(!active));
        });

        dots.forEach((dot, i) => {
            const active = i === currentIndex;
            dot.classList.toggle("active", active);

            if (active) {
                dot.setAttribute("aria-current", "true");
            } else {
                dot.removeAttribute("aria-current");
            }
        });

        if (counter) {
            counter.textContent =
                String(currentIndex + 1).padStart(2, "0") +
                " / " +
                String(slides.length).padStart(2, "0");
        }
    }

    function stopGalleryTimer() {
        if (galleryTimer) {
            clearInterval(galleryTimer);
            galleryTimer = null;
        }
    }

    function startGalleryTimer() {
        stopGalleryTimer();

        if (slides.length > 1 &&
            !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            galleryTimer = setInterval(() => {
                showSlide(currentIndex + 1);
            }, 4500);
        }
    }

    if (slides.length) {
        showSlide(0);

        dots.forEach((dot, index) => {
            dot.addEventListener("click", () => {
                showSlide(index);
                startGalleryTimer();
            });
        });

        if (previousButton) {
            previousButton.addEventListener("click", () => {
                showSlide(currentIndex - 1);
                startGalleryTimer();
            });
        }

        if (nextButton) {
            nextButton.addEventListener("click", () => {
                showSlide(currentIndex + 1);
                startGalleryTimer();
            });
        }

        if (gallery) {
            gallery.addEventListener("mouseenter", stopGalleryTimer);
            gallery.addEventListener("mouseleave", startGalleryTimer);
            gallery.addEventListener("focusin", stopGalleryTimer);
            gallery.addEventListener("focusout", startGalleryTimer);
        }

        startGalleryTimer();

        // Swipe support for touch screens
        const galleryImages = document.querySelector(".gallery-images");
        let touchStartX = 0;

        if (galleryImages) {
            galleryImages.addEventListener("touchstart", (event) => {
                touchStartX = event.changedTouches[0].clientX;
            }, { passive: true });

            galleryImages.addEventListener("touchend", (event) => {
                const touchEndX = event.changedTouches[0].clientX;
                const difference = touchEndX - touchStartX;

                if (Math.abs(difference) > 45) {
                    // In RTL layouts, a swipe left advances to the next photo.
                    showSlide(difference < 0 ? currentIndex + 1 : currentIndex - 1);
                    startGalleryTimer();
                }
            }, { passive: true });
        }
    }

    // MUSIC BUTTON
    const music = document.getElementById("backgroundMusic");
    const musicButton = document.getElementById("musicButton");

    if (music && musicButton) {
        const musicLabel = musicButton.querySelector(".music-label");

        music.volume = 0.15;

        function updateMusicButton() {
            const playing = !music.paused;
            musicButton.classList.toggle("is-playing", playing);
            musicButton.setAttribute("aria-pressed", String(playing));
            musicButton.setAttribute(
                "aria-label",
                playing ? "توقف موسیقی" : "پخش موسیقی"
            );

            if (musicLabel) {
                musicLabel.textContent = playing ? "توقف موسیقی" : "پخش موسیقی";
            }
        }

        musicButton.addEventListener("click", async () => {
            if (music.paused) {
                try {
                    await music.play();
                } catch (error) {
                    if (musicLabel) {
                        musicLabel.textContent = "امکان پخش نیست";
                    }
                    return;
                }
            } else {
                music.pause();
            }

            updateMusicButton();
        });

        music.addEventListener("play", updateMusicButton);
        music.addEventListener("pause", updateMusicButton);
        music.addEventListener("ended", updateMusicButton);
        updateMusicButton();
    }

    // SCROLL REVEAL
    const revealItems = document.querySelectorAll("[data-reveal]");
    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!reduceMotion && "IntersectionObserver" in window) {
        document.documentElement.classList.add("js-reveal");

        const observer = new IntersectionObserver((entries, currentObserver) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    currentObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.10,
            rootMargin: "0px 0px -25px 0px"
        });

        revealItems.forEach((item) => observer.observe(item));
    } else {
        revealItems.forEach((item) => item.classList.add("is-visible"));
    }

    // BACK TO TOP
    const backToTop = document.getElementById("backToTop");

    if (backToTop) {
        const updateBackToTop = () => {
            backToTop.classList.toggle("visible", window.scrollY > 420);
        };

        window.addEventListener("scroll", updateBackToTop, { passive: true });
        updateBackToTop();

        backToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: reduceMotion ? "auto" : "smooth"
            });
        });
    }
});

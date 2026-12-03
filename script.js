
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const musicButton = document.getElementById("musicButton");
const myAudio = document.getElementById("myAudio");

musicButton.addEventListener("click", () => {
  if (!myAudio.src || myAudio.getAttribute("src") === "") {
    alert("هنوز فایل موسیقی اضافه نشده است.");
    return;
  }

  if (myAudio.paused) {
    myAudio.play();
    musicButton.textContent = "Ⅱ";
  } else {
    myAudio.pause();
    musicButton.textContent = "▶";
  }
});

myAudio.addEventListener("ended", () => {
  musicButton.textContent = "▶";
});

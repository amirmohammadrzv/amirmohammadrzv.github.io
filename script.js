// Select all main sections
const sections = document.querySelectorAll(".section");

// Create scroll animation
const observer = new IntersectionObserver((entries) => {
	entries.forEach((entry) => {
		if (entry.isIntersecting) {
			entry.target.classList.add("show");
		}
	});
}, {
	threshold: 0.15
});

// Observe sections
sections.forEach((section) => {
	section.classList.add("reveal");
	observer.observe(section);
});

// Update footer year automatically
const footer = document.querySelector("footer p:last-child");

if (footer) {
	footer.textContent =
		`© ${new Date().getFullYear()} My Personal Website`;
}

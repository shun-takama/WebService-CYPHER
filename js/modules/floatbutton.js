export function initFloatbutton() {
	const floatButtons = document.querySelectorAll(".js-floatbutton");

	if (!floatButtons.length) return;

	const scrollThreshold = 600;

	const toggleVisibility = () => {
		floatButtons.forEach((button) => {
			button.classList.toggle(
				"is-show",
				window.scrollY > scrollThreshold
			);
		});
	};

	toggleVisibility();
	window.addEventListener("scroll", toggleVisibility, {
		passive: true,
	});
}
// Esc and the window's X close the page: back to where the visitor came from,
// or to the link's own address when they arrived from another site.
const close = /** @type {HTMLAnchorElement} */ (document.getElementById('close'));
const fromHome = document.referrer.startsWith(`${location.origin}/`) && history.length > 1;

close.addEventListener('click', (event) => {
	if (!fromHome || event.metaKey || event.ctrlKey || event.shiftKey) return;
	event.preventDefault();
	history.back();
});
addEventListener('keydown', (event) => {
	if (event.key === 'Escape' && !event.defaultPrevented) close.click();
});

export {};

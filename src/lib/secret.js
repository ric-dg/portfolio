// The Konami code opens a joke blue screen. Any key or click closes it.
const screen = /** @type {HTMLDialogElement} */ (document.getElementById('bluescreen'));
const code = 'ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a';
/** @type {string[]} */
let typed = [];

addEventListener('keydown', (event) => {
	const target = /** @type {HTMLElement} */ (event.target);
	if (screen.open) {
		// Tab still reaches the contact link, and Enter still opens it.
		if (['Tab', 'Shift', 'Control', 'Alt', 'Meta'].includes(event.key)) return;
		if (event.key === 'Enter' && target.closest('a')) return;
		event.preventDefault();
		screen.close();
		return;
	}
	if (target.closest('input, textarea')) return;
	typed = [...typed, event.key.length === 1 ? event.key.toLowerCase() : event.key].slice(-10);
	if (typed.join(' ') !== code) return;
	typed = [];
	screen.showModal();
	screen.focus(); // Not the link, so that Enter counts as any key.
});
screen.onclick = () => screen.close();

export {};

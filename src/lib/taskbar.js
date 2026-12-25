const root = document.documentElement;
const themeButton = /** @type {HTMLElement} */ (document.getElementById('theme'));
const clock = /** @type {HTMLElement} */ (document.getElementById('clock'));

// Light or dark. Until someone picks one, the site follows the device.
const device = matchMedia('(prefers-color-scheme: dark)');
const theme = () => root.dataset.theme || (device.matches ? 'dark' : 'light');
const showTheme = () => {
	themeButton.textContent = theme();
	themeButton.ariaLabel = `Color theme: ${theme()}`;
};
themeButton.onclick = () => {
	const next = theme() === 'dark' ? 'light' : 'dark';
	root.dataset.theme = next;
	try {
		localStorage.setItem('theme', next);
	} catch {
		// Storage is blocked: the choice lasts until the page closes.
	}
	showTheme();
};
device.onchange = showTheme;
showTheme();
themeButton.hidden = false;

const manila = new Intl.DateTimeFormat('en-US', { timeStyle: 'short', timeZone: 'Asia/Manila' });
const tick = () => {
	clock.textContent = manila.format();
	setTimeout(tick, 60000 - (Date.now() % 60000));
};
tick();
clock.hidden = false;

export {};

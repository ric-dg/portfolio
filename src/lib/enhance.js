const root = document.documentElement;
/** @param {string} id */
const $ = (id) => /** @type {HTMLElement} */ (document.getElementById(id));

const store = {
	/** @param {string} key */
	get(key) {
		try {
			return localStorage.getItem(key);
		} catch {
			return null;
		}
	},
	/** @param {string} key @param {string} value */
	set(key, value) {
		try {
			localStorage.setItem(key, value);
		} catch {
			return;
		}
	}
};

const themes = ['', 'light', 'dark'];
const themeButton = $('theme');
const showTheme = () => {
	const name = root.dataset.theme || 'auto';
	themeButton.textContent = name;
	themeButton.ariaLabel = `Color theme: ${name}`;
};
themeButton.onclick = () => {
	const next = themes[(themes.indexOf(root.dataset.theme ?? '') + 1) % themes.length];
	root.dataset.theme = next;
	store.set('theme', next);
	showTheme();
};
showTheme();
themeButton.hidden = false;

const clock = $('clock');
const manila = new Intl.DateTimeFormat('en-US', { timeStyle: 'short', timeZone: 'Asia/Manila' });
const tick = () => {
	clock.textContent = manila.format();
	setTimeout(tick, 60000 - (Date.now() % 60000));
};
tick();
clock.hidden = false;

if (navigator.clipboard) {
	const copy = $('copy');
	copy.hidden = false;
	copy.onclick = async () => {
		try {
			// Read from the link: Cloudflare hides the address there from bots, and
			// a second plain copy in the HTML would undo that.
			await navigator.clipboard.writeText($('email').textContent?.trim() ?? '');
			$('copied').textContent = 'Copied';
		} catch {
			$('copied').textContent = 'Could not copy. Select the address instead.';
		}
	};
}

// Counts one visit per browser session. If the counter API is unavailable the
// widget stays hidden, so it never shows a made-up number.
try {
	const counted = sessionStorage.getItem('counted');
	const response = await fetch('/api/visits', { method: counted ? 'GET' : 'POST' });
	const { visits } = await response.json();
	if (response.ok && Number.isInteger(visits)) {
		sessionStorage.setItem('counted', '1');
		$('visits').textContent = String(visits).padStart(6, '0');
		$('counter').hidden = false;
	}
} catch {
	$('counter').hidden = true;
}

export {};

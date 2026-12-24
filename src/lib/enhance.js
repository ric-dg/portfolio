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

// Spam check for the contact form (Cloudflare Turnstile). It loads when someone
// starts on the form, and stays invisible unless it needs a click.
const form = /** @type {HTMLFormElement} */ ($('contact-form'));
let passed = false;
let waiting = false;
/** @type {string | undefined} */
let widget;

/** @param {string} text */
const say = (text) => ($('sending').textContent = text);
const checkFailed = () => {
	if (waiting) say('The spam check did not work. Please use the email address above.');
	waiting = false;
};
const loadCheck = () => {
	form.removeEventListener('focusin', loadCheck);
	if (document.getElementById('turnstile')) return;
	const script = document.createElement('script');
	script.id = 'turnstile';
	script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
	script.onload = () => {
		const box = $('human');
		widget = window.turnstile.render(box, {
			sitekey: box.dataset.sitekey,
			appearance: 'interaction-only',
			callback: () => {
				passed = true;
				if (waiting) form.requestSubmit();
			},
			'expired-callback': () => (passed = false),
			'error-callback': checkFailed
		});
	};
	script.onerror = () => {
		script.remove();
		checkFailed();
	};
	document.head.append(script);
};
form.addEventListener('focusin', loadCheck);
form.addEventListener('submit', (event) => {
	say('Sending…');
	waiting = !passed;
	if (passed) return;
	event.preventDefault();
	loadCheck();
});
// Coming back with the Back button: a check only works for one message.
addEventListener('pageshow', (event) => {
	if (!event.persisted) return;
	say('');
	passed = waiting = false;
	if (widget) window.turnstile.reset(widget);
});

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

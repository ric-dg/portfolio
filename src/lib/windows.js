// Makes the drawn title bar buttons work: minimize rolls a window up to its
// bar, maximize gives it the full width, and close leaves a Recycle Bin that
// puts it back. Nothing is saved, so a reload restores everything.
for (const win of /** @type {NodeListOf<HTMLElement>} */ (document.querySelectorAll('.window'))) {
	const controls = win.querySelector('.controls');
	if (!controls) continue;
	const title = /** @type {HTMLElement} */ (win.querySelector('.bar span'));
	const org = title.textContent;
	const name = win.querySelector('h1, h3')?.textContent?.trim() ?? org;

	/** @param {string} label @param {() => void} onclick */
	const add = (label, onclick) => {
		const button = document.createElement('button');
		button.type = 'button';
		button.title = label;
		button.ariaLabel = `${label}: ${name}`;
		button.onclick = onclick;
		controls.insertBefore(button, controls.querySelector('a'));
		return button;
	};

	const minimize = add('Minimize', () => {
		const small = win.toggleAttribute('data-min');
		minimize.ariaPressed = String(small);
		title.textContent = small ? name : org; // Several windows share a company name.
	});
	const maximize = add('Maximize', () => {
		// On a rolled-up window this button opens it again first.
		if (win.hasAttribute('data-min')) return minimize.click();
		maximize.ariaPressed = String(win.toggleAttribute('data-max'));
	});
	minimize.ariaPressed = maximize.ariaPressed = 'false';

	// The case study's X is a link and has its own script.
	if (controls.querySelector('a')) continue;
	const close = add('Close', () => {
		const bin = document.createElement('button');
		bin.type = 'button';
		bin.className = 'button bin';
		bin.textContent = `Recycle Bin: restore ${name}`;
		bin.onclick = () => {
			bin.remove();
			win.hidden = false;
			close.focus();
		};
		win.after(bin);
		win.hidden = true;
		bin.focus();
	});
}

export {};

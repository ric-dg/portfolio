<!-- A joke for people who know the Konami code. See secret.js. -->
<dialog id="bluescreen" aria-labelledby="bluescreen-title" tabindex="-1">
	<div>
		<p>A problem has been detected and this portfolio has been shut down to prevent boredom.</p>
		<h2 id="bluescreen-title">TOO_MANY_BUTTONS_PRESSED</h2>
		<p>
			If this is the first time you have seen this screen, congratulations: you know the code. If it
			appears again, that was on purpose.
		</p>
		<p>Check that your team has enough developers. If not, <a href="#contact">contact Ric</a>.</p>
		<p>Technical information:</p>
		<p>*** STOP: 0x00001995 (0xCAFEBABE, 0x0BADC0DE, 0x00C0FFEE)</p>
		<p>Press any key to continue <span aria-hidden="true">_</span></p>
	</div>
</dialog>

<style>
	dialog {
		width: 100%;
		max-width: none;
		height: 100%;
		max-height: none;
		padding: var(--space-3) var(--gutter);
		border: 0;
		outline: 0;
		background: #0000a8;
		color: #fff;
		font: 1rem/1.5 var(--font-mono);
	}

	div {
		display: grid;
		gap: var(--space-3);
		max-width: 48rem;
	}

	h2 {
		font: inherit;
		overflow-wrap: anywhere;
	}

	a,
	a:visited {
		color: #ffe600;
	}

	a:focus-visible {
		outline-color: #fff;
	}
</style>

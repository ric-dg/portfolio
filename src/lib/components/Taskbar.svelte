<script lang="ts">
	import { sections } from '$lib/data/site';
	import script from '$lib/taskbar.js?raw';

	/** Where the sections are: empty on the home page, '/' on other pages. */
	let { home = '' }: { home?: string } = $props();
</script>

<nav aria-label="Sections">
	<a class="start" href="#top">Top</a>
	{#each sections as { id, label } (id)}
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- plain link, no client router -->
		<a href="{home}#{id}">{label}</a>
	{/each}
	<div class="tray">
		<button id="theme" type="button" aria-label="Color theme" hidden></button>
		<time id="clock" title="Time in Manila" hidden></time>
	</div>
</nav>
<!-- eslint-disable-next-line svelte/no-at-html-tags -- our own code, inlined at build time -->
{@html `<script type="module">${script}<` + '/script>'}

<style>
	/* Room at the end of the page for the bar that covers it. */
	:global(body) {
		padding-bottom: calc(var(--taskbar) + env(safe-area-inset-bottom));
	}

	nav {
		position: fixed;
		inset: auto 0 0;
		z-index: 1;
		display: flex;
		height: calc(var(--taskbar) + env(safe-area-inset-bottom));
		padding-bottom: env(safe-area-inset-bottom);
		background: linear-gradient(
			var(--luna-lit),
			var(--luna) 12%,
			var(--luna) 85%,
			var(--luna-deep)
		);
		color: #fff;
		font-size: 0.8125rem;
	}

	a {
		display: grid;
		flex: 0 1 9rem;
		place-items: center;
		margin: 4px 0 4px 3px;
		padding-inline: 0.4rem;
		border-radius: 3px;
		background: rgb(255 255 255 / 10%);
		box-shadow: inset 1px 1px 0 rgb(255 255 255 / 25%);
		color: #fff;
		text-decoration: none;
	}

	a:visited {
		color: #fff;
	}

	a:hover,
	button:hover {
		background: var(--luna-deep);
	}

	:focus-visible {
		outline-color: #fff;
		outline-offset: -3px;
	}

	.start {
		flex: none;
		margin: 0;
		padding-inline: 1rem 1.25rem;
		border-radius: 0 10px 10px 0;
		background: linear-gradient(var(--start-lit), var(--start) 20%);
		font: italic 700 1rem var(--font-title);
	}

	.start:hover {
		background: var(--start);
	}

	.tray {
		display: flex;
		align-items: center;
		margin-left: auto;
		padding-right: env(safe-area-inset-right);
		background: rgb(0 0 0 / 14%);
		box-shadow: inset 1px 0 0 rgb(255 255 255 / 30%);
	}

	button {
		height: 100%;
		min-width: 2.9rem;
		padding-inline: 0.5rem;
		border: 0;
		text-transform: capitalize;
		background: none;
		color: inherit;
	}

	time {
		padding-inline: 0.5rem 0.9rem;
		white-space: nowrap;
	}

	@media (max-width: 40rem) {
		a {
			flex: 1 1 auto;
			padding-inline: 0.2rem;
		}

		.start {
			flex: none;
			padding-inline: 0.6rem 0.8rem;
		}

		time {
			display: none;
		}
	}

	@media print {
		:global(body) {
			padding-bottom: 0;
		}

		nav {
			display: none;
		}
	}
</style>

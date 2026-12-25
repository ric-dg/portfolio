<script lang="ts">
	import type { Snippet } from 'svelte';

	/** `close`: where the X leads. Without it, the X is only decoration. */
	let { title, close, children }: { title: string; close?: string; children: Snippet } = $props();
</script>

<div class="window">
	<p class="bar">
		<span>{title}</span>
		<svg viewBox="0 0 58 18" width="74" height="23" aria-hidden="true">
			<rect x=".5" y=".5" width="17" height="17" rx="3" />
			<rect x="20.5" y=".5" width="17" height="17" rx="3" />
			<rect x="40.5" y=".5" width="17" height="17" rx="3" class="close" />
			<path d="M5 13h6M25 5h8v8h-8zM25 6h8M45 5l8 8M53 5l-8 8" />
		</svg>
		<span class="controls">
			<!-- windows.js adds the buttons here. -->
			{#if close}
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- plain link, no client router -->
				<a id="close" href={close} title="Close (Esc)" aria-label="Close"></a>
			{/if}
		</span>
	</p>
	{@render children()}
</div>

<style>
	.window {
		overflow: hidden;
		border: 3px solid var(--luna);
		border-top: 0;
		border-radius: 8px 8px 0 0;
		background: var(--panel);
		box-shadow: 4px 6px 0 rgb(0 20 60 / 25%);
	}

	/* Real buttons, laid over the drawn ones and a bit larger. */
	.controls {
		position: absolute;
		inset: 0 0.35rem 0 auto;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		width: 76px;
	}

	.controls :global(:is(a, button)) {
		padding: 0;
		border: 0;
		background: none;
	}

	.controls a {
		grid-column: 3;
	}

	.controls :global(:is(a, button):hover) {
		background: rgb(255 255 255 / 25%);
	}

	.controls :global(:focus-visible) {
		outline-color: #fff;
		outline-offset: -3px;
	}

	.window:global([data-min]) > :global(:not(.bar)) {
		display: none;
	}

	.window:global([data-max]) {
		grid-column: 1 / -1;
	}

	:global(.bin) {
		align-self: start;
		justify-self: start;
		text-align: left;
	}

	/* A long name on a rolled-up window stops before the buttons. */
	.bar > span:first-child {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.bar {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-1);
		padding: 0.35rem 0.35rem 0.35rem 0.6rem;
		background: linear-gradient(
			var(--luna-lit),
			var(--luna) 18%,
			var(--luna) 80%,
			var(--luna-deep)
		);
		color: #fff;
		font: 700 0.875rem/1.3 var(--font-title);
	}

	svg {
		flex: none;
		fill: var(--luna-lit);
		stroke: #fff;
	}

	.close {
		fill: #d6492a;
	}

	path {
		fill: none;
		stroke-width: 1.6;
	}
</style>

<script lang="ts">
	import type { Snippet } from 'svelte';

	/** `close`: where the X leads. Without it, the X is only decoration. */
	let { title, close, children }: { title: string; close?: string; children: Snippet } = $props();
</script>

<div class="window">
	<p class="bar">
		<span>{title}</span>
		<svg viewBox="0 0 58 18" width="58" height="18" aria-hidden="true">
			<rect x=".5" y=".5" width="17" height="17" rx="3" />
			<rect x="20.5" y=".5" width="17" height="17" rx="3" />
			<rect x="40.5" y=".5" width="17" height="17" rx="3" class="close" />
			<path d="M5 13h6M25 5h8v8h-8zM25 6h8M45 5l8 8M53 5l-8 8" />
		</svg>
		{#if close}
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- plain link, no client router -->
			<a id="close" href={close} title="Close (Esc)" aria-label="Close"></a>
		{/if}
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

	/* Covers the drawn X, with room around it for a finger. */
	a {
		position: absolute;
		inset: 0 0 0 auto;
		width: 2rem;
	}

	a:hover {
		background: rgb(255 255 255 / 25%);
	}

	a:focus-visible {
		outline-color: #fff;
		outline-offset: -3px;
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

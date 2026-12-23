<script lang="ts">
	// A CSS marquee. It pauses on hover, and the checkbox stops it for good:
	// anything that moves for more than five seconds needs an off switch.
	let { text }: { text: string } = $props();
</script>

<div class="marquee">
	<div class="view">
		<p>{text}</p>
		<p aria-hidden="true">{text}</p>
	</div>
	<label><input type="checkbox" />Pause</label>
</div>

<style>
	.marquee {
		display: flex;
		align-items: center;
		border-block: 1px solid var(--border);
		background: var(--face);
		font-size: 0.875rem;
	}

	.view {
		display: flex;
		flex: 1;
		min-width: 0;
		overflow: hidden;
		white-space: nowrap;
	}

	p {
		flex: none;
		min-width: 100%;
		padding-right: 4rem;
		padding-left: var(--gutter);
		animation: scroll 32s linear infinite;
	}

	.marquee:hover p,
	.marquee:has(:checked) p {
		animation-play-state: paused;
	}

	label {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		min-height: 2.75rem;
		padding-inline: 0.75rem var(--gutter);
		border-left: 1px solid var(--border);
		cursor: pointer;
	}

	input {
		margin: 0;
		accent-color: var(--luna);
	}

	@keyframes scroll {
		to {
			transform: translateX(-100%);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.view {
			white-space: normal;
		}

		p {
			flex: 1;
			padding-block: 0.4rem;
			animation: none;
		}

		p + p,
		label {
			display: none;
		}
	}
</style>

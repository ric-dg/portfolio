<script lang="ts">
	import type { Picture } from '@sveltejs/enhanced-img';

	let { image, title }: { image: Picture; title: string } = $props();

	const id = $props.id();
</script>

<!-- The native popover gives us Escape, click-outside and focus return. -->
<button type="button" popovertarget={id} aria-label="Enlarge screenshot of {title}">
	<enhanced:img src={image} sizes="(min-width: 40rem) 26rem, 92vw" alt="" loading="lazy" />
</button>
<div {id} popover role="dialog" aria-label="Screenshot of {title}">
	<enhanced:img src={image} sizes="94vw" alt="Screenshot of {title}" loading="lazy" />
	<button type="button" class="button" popovertarget={id} popovertargetaction="hide">Close</button>
</div>

<style>
	button:not(.button) {
		display: block;
		width: 100%;
		max-width: 30rem;
		padding: 0;
		overflow: hidden;
		border: 1px solid var(--border);
		background: none;
		cursor: zoom-in;
	}

	button :global(img) {
		display: block;
		width: 100%;
		height: auto;
		aspect-ratio: 16 / 9;
		object-fit: cover;
		object-position: top;
	}

	[popover] {
		max-width: 94vw;
		padding: 0.5rem;
		border: 3px solid var(--luna);
		background: var(--face);
		text-align: right;
	}

	[popover]::backdrop {
		background: rgb(0 0 0 / 70%);
	}

	[popover] :global(img) {
		display: block;
		width: auto;
		max-width: 100%;
		height: auto;
		max-height: calc(90dvh - 5rem);
		margin-bottom: 0.5rem;
	}
</style>

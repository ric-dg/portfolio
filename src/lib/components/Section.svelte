<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		id,
		heading,
		note,
		children
	}: { id?: string; heading: string; note?: string; children: Snippet } = $props();
</script>

<section {id}>
	<h2>{heading}</h2>
	{#if note}<p class="note">{note}</p>{/if}
	{@render children()}
</section>

<style>
	section {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: var(--space-2);
	}

	/* Explorer's group header: bold label over a line that fades out. */
	h2 {
		padding-bottom: 0.4rem;
		border-bottom: 2px solid;
		border-image: linear-gradient(90deg, var(--luna-lit), transparent) 1;
		color: var(--heading);
		font-size: 1.5rem;
	}

	.note {
		max-width: 44rem;
		color: var(--fg-dim);
	}
</style>

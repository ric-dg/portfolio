<script lang="ts">
	import Window from '$lib/components/Window.svelte';
</script>

<!-- Prerendered to 404.html, which Cloudflare Pages serves with a 404 status. -->
<svelte:head>
	<title>The page cannot be displayed</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<main>
	<Window title="Error 404">
		<div>
			<h1>The page cannot be displayed</h1>
			<p>It may have moved, or the address may have a typing error.</p>
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- plain link, no client router -->
			<p><a class="button" href="/">Go to the home page</a></p>
		</div>
	</Window>
</main>

<style>
	main {
		max-width: 34rem;
		margin: 12vh auto;
		padding-inline: var(--gutter);
	}

	div {
		display: grid;
		gap: var(--space-2);
		padding: var(--space-3);
	}

	h1 {
		font-size: 1.5rem;
	}
</style>

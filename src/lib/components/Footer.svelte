<script lang="ts">
	import { site, webring } from '$lib/data/site';

	const badge = `<a href="${site.url}"><img src="${site.url}badge.png" width="88" height="31" alt="Ricardo De Guzman Jr."></a>`;
</script>

<footer>
	<!-- eslint-disable svelte/no-navigation-without-resolve -- external sites -->
	<ul class="badges" aria-label="Badges">
		<li><a class="svelte" href="https://svelte.dev/">Made with<b>SvelteKit</b></a></li>
		<li><a class="source" href={site.source}>View<b>Source</b></a></li>
		<li><span class="any">Best viewed in<b>Any browser</b></span></li>
	</ul>
	<p class="ring">
		<b>Teammates webring</b>
		{#each webring as { name, url } (url)}
			<a href={url}>{name}</a>
		{/each}
	</p>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
	<details id="badge">
		<summary>
			<img src="/badge.png" width="88" height="31" alt="My badge" loading="lazy" /> Link to me
		</summary>
		<p>Copy this to your site:</p>
		<code>{badge}</code>
	</details>
	<p id="counter" hidden>Visits since December 2026 <output id="visits"></output></p>
	<p class="legal">
		&copy; {__BUILD_DATE__.slice(0, 4)}
		{site.name} Last updated <time datetime={__BUILD_DATE__}>{__BUILD_DATE__}</time>.
	</p>
</footer>

<style>
	footer {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2) var(--space-3);
		padding: var(--space-3) var(--gutter);
		/* The rainbow divider every homepage had. */
		border-top: 5px solid;
		border-image: linear-gradient(90deg, #e3342f, #f6993f, #ffe600, #38b24a, #3f7ff0, #8e44ad) 1;
		background: var(--face);
		font-size: 0.875rem;
	}

	.badges {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	/* 88x31, the classic button size. */
	.badges :is(a, span) {
		display: grid;
		align-content: center;
		width: 88px;
		height: 31px;
		border: 2px outset #d8d8d8;
		color: #fff;
		font:
			10px/1.1 Verdana,
			var(--font-ui);
		text-align: center;
		text-decoration: none;
	}

	.badges b {
		display: block;
		font-size: 11px;
	}

	.svelte {
		background: #b32d00;
	}
	.source {
		background: #1b1b1b;
	}
	.any {
		background: var(--luna-deep);
	}

	summary {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 2.75rem;
		color: var(--link);
		text-decoration: underline;
		cursor: pointer;
	}

	summary::-webkit-details-marker {
		display: none;
	}

	code {
		display: block;
		max-width: 30rem;
		padding: 0.5rem;
		border: 2px inset var(--border);
		background: var(--panel);
		font: 0.8125rem/1.5 var(--font-mono);
		overflow-wrap: anywhere;
		user-select: all;
	}

	.ring {
		display: flex;
		flex-wrap: wrap;
		gap: 0 var(--space-2);
	}

	.ring a {
		padding-block: 0.2rem;
	}

	output {
		padding: 0.1rem 0.35rem;
		border: 2px inset var(--border);
		background: #000;
		color: #3ef25c;
		font-family: var(--font-mono);
		letter-spacing: 0.15em;
	}

	.legal {
		flex-basis: 100%;
		color: var(--fg-dim);
	}
</style>

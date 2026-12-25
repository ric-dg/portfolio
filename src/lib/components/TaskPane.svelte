<script lang="ts">
	import { news } from '$lib/data/news';
	import { site } from '$lib/data/site';

	const day = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' });
</script>

<aside aria-label="Quick facts">
	<div class="stick">
		<details open>
			<summary>At a glance</summary>
			<dl>
				<dt>Based in</dt>
				<dd>Manila, Philippines</dd>
				<dt>Building since</dt>
				<dd>2015: games, then web, then cloud</dd>
				<dt>Studied</dt>
				<dd>BS Computer Science, EARIST</dd>
			</dl>
		</details>
		<details open>
			<summary>What’s new</summary>
			<dl>
				<!-- eslint-disable svelte/no-navigation-without-resolve -- plain links, no client router -->
				{#each news as { date, text, link } (text)}
					<dt><time datetime={date}>{day.format(new Date(date))}</time></dt>
					<dd>
						{#if link}<a href={link}>{text}</a>{:else}{text}{/if}
					</dd>
				{/each}
				<!-- eslint-enable svelte/no-navigation-without-resolve -->
			</dl>
		</details>
		<details open>
			<summary>Other places</summary>
			<ul>
				<!-- eslint-disable svelte/no-navigation-without-resolve -- external sites -->
				<li><a href={site.github}>GitHub</a></li>
				<li><a href={site.linkedin}>LinkedIn</a></li>
				<li><a href={site.cv}>Curriculum vitae (PDF)</a></li>
				<!-- eslint-enable svelte/no-navigation-without-resolve -->
			</ul>
		</details>
	</div>
</aside>

<style>
	aside {
		padding: var(--space-2) var(--gutter);
		background: linear-gradient(var(--pane), light-dark(#6375d6, #10141f));
	}

	.stick {
		display: grid;
		gap: var(--space-2);
	}

	details {
		overflow: hidden;
		border-radius: 6px 6px 0 0;
		background: var(--pane-box);
		font-size: 0.875rem;
	}

	summary {
		display: flex;
		align-items: center;
		justify-content: space-between;
		min-height: 2.25rem;
		padding-inline: 0.75rem;
		background: linear-gradient(90deg, light-dark(#fff, #2c3654), light-dark(#c6d3f7, #232b44));
		color: var(--heading);
		font: 700 0.9375rem var(--font-title);
		cursor: pointer;
	}

	summary::-webkit-details-marker {
		display: none;
	}

	/* The round chevron, flipped while the group is open. */
	summary::after {
		content: '';
		width: 0.5rem;
		height: 0.5rem;
		margin: 0 0.3rem 0.3rem;
		border: solid;
		border-width: 0 2px 2px 0;
		rotate: 45deg;
	}

	[open] summary::after {
		margin-bottom: -0.3rem;
		rotate: 225deg;
	}

	dl,
	ul {
		padding: 0.75rem;
	}

	dt {
		color: var(--fg-dim);
	}

	dd + dt {
		margin-top: 0.5rem;
	}

	li a {
		display: inline-block;
		padding-block: 0.3rem;
	}

	a:visited {
		color: var(--link);
	}

	@media (min-width: 40rem) and (max-width: 63.99rem) {
		.stick {
			grid-template-columns: 1fr 1fr;
			align-items: start;
		}
	}

	/* Stays in view only where all of it fits above the taskbar. */
	@media (min-width: 64rem) and (min-height: 50rem) {
		.stick {
			position: sticky;
			top: var(--space-2);
		}
	}
</style>

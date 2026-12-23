<script lang="ts">
	import type { Project } from '$lib/types';
	import ProjectBody from './ProjectBody.svelte';
	import Window from './Window.svelte';

	let { projects, more }: { projects: Project[]; more: string } = $props();

	const featured = $derived(projects.filter((p) => p.featured));
	const rest = $derived(projects.filter((p) => !p.featured));
</script>

<div class="cards">
	{#each featured as project (project.title)}
		<Window title={project.org ?? 'Personal'}>
			<article>
				<h3>{project.title}</h3>
				<ProjectBody {project} />
			</article>
		</Window>
	{/each}
</div>

<h3 class="more">{more}</h3>
<div class="rows">
	{#each rest as project (project.title)}
		<details>
			<summary>
				<svg viewBox="0 0 20 16" width="20" height="16" aria-hidden="true">
					<path d="M1 3a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1z" />
					<path class="front" d="M1 6h18v8a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1z" />
				</svg>
				<span class="name">{project.title}</span>
				<span class="meta">{project.org ?? project.role}</span>
				{#if project.wip}<span class="wip">Under construction</span>{/if}
			</summary>
			<div class="body"><ProjectBody {project} /></div>
		</details>
	{/each}
</div>

<style>
	.cards {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr));
		gap: var(--space-3);
	}

	/* Windows in a row share a height. */
	.cards :global(.window) {
		height: 100%;
	}

	article {
		display: grid;
		gap: 0.6rem;
		padding: var(--space-2);
	}

	h3 {
		font-size: 1.125rem;
	}

	.more {
		margin-top: var(--space-1);
		color: var(--heading);
	}

	.rows {
		border: 1px solid var(--border);
		background: var(--panel);
	}

	details + details {
		border-top: 1px solid var(--border-soft);
	}

	summary {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr) auto;
		align-items: center;
		gap: 0 0.75rem;
		min-height: 2.75rem;
		padding: 0.4rem 0.75rem;
		cursor: pointer;
	}

	summary::-webkit-details-marker {
		display: none;
	}

	summary:hover {
		background: var(--pane-box);
	}

	[open] > summary {
		background: var(--luna);
		color: #fff;
	}

	svg {
		fill: #d9a520;
	}

	.front {
		fill: #ffd75e;
	}

	.meta {
		color: var(--fg-dim);
		font-size: 0.875rem;
	}

	[open] .meta {
		color: inherit;
	}

	/* The era's favourite sign, used only where it is true. */
	.wip {
		grid-column: 2 / -1;
		justify-self: start;
		padding: 0 0.4rem;
		border: 4px solid;
		border-image: repeating-linear-gradient(-45deg, #1b1b1b 0 5px, #ffcc00 5px 10px) 4;
		background: #ffcc00;
		color: #1b1b1b;
		font-size: 0.8125rem;
		line-height: 1.3;
	}

	.body {
		display: grid;
		gap: 0.6rem;
		padding: 0.75rem 0.75rem var(--space-2);
	}

	@media (min-width: 40rem) {
		.body {
			padding-left: 2.75rem;
		}
	}
</style>

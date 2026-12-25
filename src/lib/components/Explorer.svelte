<script lang="ts">
	import type { Project } from '$lib/types';
	import ProjectBody from './ProjectBody.svelte';

	let { projects }: { projects: Project[] } = $props();

	const hasCompany = $derived(projects.some((project) => project.org));
</script>

<!-- A folder in Explorer's Details view. Works as a plain list without
     JavaScript; enhance.js shows the column headers and does the sorting. -->
<div class="explorer" class:wide={hasCompany} data-explorer>
	<div class="head" data-head hidden>
		<button type="button" data-by="name" aria-pressed="false">Name</button>
		{#if hasCompany}
			<button type="button" data-by="org" aria-pressed="false">Company</button>
		{/if}
		<button type="button" data-by="kind" aria-pressed="false">Type</button>
	</div>
	<div data-rows>
		{#each projects as project (project.title)}
			<details data-name={project.title} data-org={project.org} data-kind={project.kind}>
				<summary>
					<svg viewBox="0 0 20 16" width="20" height="16" aria-hidden="true">
						<path d="M1 3a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1z" />
						<path class="front" d="M1 6h18v8a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1z" />
					</svg>
					<span>
						{project.title}
						{#if project.wip}<span class="wip">Under construction</span>{/if}
					</span>
					<span class="meta">
						{#if hasCompany}<span>{project.org}</span>{/if}
						<span>{project.kind}</span>
					</span>
				</summary>
				<div class="body"><ProjectBody {project} /></div>
			</details>
		{/each}
	</div>
	<div class="status">
		<span data-status role="status">{projects.length} objects</span>
		<label data-group hidden><input type="checkbox" /> Show in groups</label>
	</div>
</div>

<style>
	.explorer {
		--columns: 20px minmax(0, 1fr) 7.5rem;
		border: 1px solid var(--border);
		background: var(--panel);
	}

	.head {
		display: flex;
		background: var(--face);
	}

	.head[hidden],
	label[hidden] {
		display: none;
	}

	button {
		flex: 1;
		min-height: 2.25rem;
		padding: 0.25rem 0.75rem;
		border: 0;
		border-right: 1px solid var(--border);
		border-bottom: 2px solid var(--border);
		background: none;
		color: var(--fg);
		font-size: 0.875rem;
		text-align: left;
	}

	button:last-child {
		border-right: 0;
	}

	button:hover {
		border-bottom-color: #e59700;
	}

	/* The little arrow that shows the sort direction. enhance.js sets both
	   attributes, so Svelte would drop these rules without :global. */
	.head :global([aria-pressed='true'])::after {
		content: '';
		display: inline-block;
		margin-left: 0.4rem;
		border: 0.3rem solid transparent;
		border-top: 0;
		border-bottom-color: currentcolor;
		vertical-align: 0.12em;
	}

	.explorer :global([data-down] [aria-pressed='true'])::after {
		rotate: 180deg;
	}

	/* Added by enhance.js, so Svelte never sees them. */
	.explorer :global(h4) {
		margin: 0;
		padding: 0.9rem 0.75rem 0.3rem;
		border-bottom: 1px solid;
		border-image: linear-gradient(90deg, var(--luna-lit), transparent 75%) 1;
		color: var(--heading);
		font: 700 0.9375rem var(--font-title);
	}

	details {
		border-bottom: 1px solid var(--border-soft);
	}

	summary {
		display: grid;
		grid-template-columns: 20px minmax(0, 1fr);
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
		display: flex;
		grid-column: 2;
		gap: 0.75rem;
		color: var(--fg-dim);
		font-size: 0.875rem;
	}

	[open] .meta {
		color: inherit;
	}

	/* The era's favourite sign, used only where it is true. */
	.wip {
		display: inline-block;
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

	.status {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0 var(--space-2);
		min-height: 2.25rem;
		padding-inline: 0.75rem;
		background: var(--face);
		font-size: 0.8125rem;
	}

	label {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		min-height: 2.25rem;
		cursor: pointer;
	}

	@media (min-width: 40rem) {
		.wide {
			--columns: 20px minmax(0, 1fr) 7rem 7.5rem;
		}

		summary {
			grid-template-columns: var(--columns);
		}

		/* Company and type become columns of the row. */
		.meta {
			display: contents;
		}

		.meta span {
			color: var(--fg-dim);
			font-size: 0.875rem;
		}

		[open] .meta span {
			color: inherit;
		}

		.body {
			padding-left: 2.75rem;
		}

		/* Headers sit right above their columns. */
		.head button:not(:first-child) {
			flex: 0 0 8.25rem;
		}

		.head button:nth-child(2):not(:last-child) {
			flex-basis: 7.75rem;
		}
	}
</style>

<script lang="ts">
	import type { Project } from '$lib/types';
	import Explorer from './Explorer.svelte';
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
<Explorer projects={rest} />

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

	.cards :global(.window[data-min]) {
		height: auto;
		align-self: start;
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
</style>

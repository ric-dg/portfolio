<script lang="ts">
	import type { Project } from '$lib/types';
	import Screenshot from './Screenshot.svelte';

	let { project }: { project: Project } = $props();
</script>

{#if project.image}<Screenshot image={project.image} title={project.title} />{/if}
{#if project.featured || project.org}<p class="role">{project.role}</p>{/if}
<p>{project.summary}</p>
<ul>
	{#each project.stack as tech (tech)}<li>{tech}</li>{/each}
</ul>
{#if project.variants}
	<p class="role">Deployed for {project.variants.join(', ')}</p>
{/if}
{#if project.note}<p class="role">{project.note}</p>{/if}
{#if project.caseStudy}
	<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- plain link, no client router -->
	<p><a href={project.caseStudy}>Read the case study</a></p>
{/if}
{#if project.link}
	<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- always an external URL -->
	<p><a href={project.link}>Open {project.title}</a></p>
{/if}

<style>
	p {
		max-width: 44rem;
		font-size: 0.9375rem;
	}

	.role {
		color: var(--fg-dim);
		font-size: 0.875rem;
	}

	ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
	}

	li {
		padding: 0.1rem 0.5rem;
		border: 1px solid var(--border);
		background: var(--face);
		font-size: 0.8125rem;
	}
</style>

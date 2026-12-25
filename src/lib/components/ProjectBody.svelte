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
	<a class="case" href={project.caseStudy} data-case><b>New!</b> Read the case study &raquo;</a>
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

	/* A 90s homepage button: thick bevel, bold label, "NEW!" sticker. */
	.case {
		display: inline-flex;
		align-items: center;
		justify-self: start;
		gap: 0.6rem;
		min-height: 3rem;
		margin-top: 0.25rem;
		padding: 0.15rem 0.9rem 0.15rem 0.4rem;
		border: 4px outset #7fa8ff;
		background: var(--luna-deep);
		color: #fff;
		font: 700 1rem/1.2 var(--font-ui);
		text-decoration: none;
	}

	.case:hover {
		background: var(--luna);
		text-decoration: underline;
	}

	.case:active {
		border-style: inset;
	}

	.case b {
		padding: 0.75rem 0.6rem;
		background: #ffe600;
		clip-path: polygon(
			50% 0,
			61% 16%,
			78% 5%,
			82% 24%,
			100% 27%,
			91% 50%,
			100% 73%,
			82% 76%,
			78% 95%,
			61% 84%,
			50% 100%,
			39% 84%,
			22% 95%,
			18% 76%,
			0 73%,
			9% 50%,
			0 27%,
			18% 24%,
			22% 5%,
			39% 16%
		);
		color: #c00000;
		font-size: 0.8125rem;
		text-transform: uppercase;
	}

	/* enhance.js adds data-blink when the button comes on screen, and on hover. Blinks for
	   under 5 seconds, then stays on (WCAG 2.2.2). */
	@media (prefers-reduced-motion: no-preference) {
		.case:global([data-blink]) b {
			animation: blink 0.9s steps(1) 5;
		}
	}

	@keyframes blink {
		60% {
			opacity: 0;
		}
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

<script lang="ts">
	import { jobs } from '$lib/data/career';
	import { site } from '$lib/data/site';
	import Window from './Window.svelte';

	const current = jobs.filter((job) => job.current);
</script>

<header id="top">
	<!-- Drawn, not photographed. Moon and stars are transparent by day, so one
	     drawing serves both themes. -->
	<svg class="sky" viewBox="0 0 640 200" aria-hidden="true">
		<g class="night">
			<circle cx="120" cy="76" r="32" />
			<path
				d="M30 40h3v3h-3zM210 30h2v2h-2zM190 130h3v3h-3zM300 60h3v3h-3zM400 28h2v2h-2zM590 50h3v3h-3zM620 120h2v2h-2z"
			/>
		</g>
		<path
			class="cloud"
			d="M53 158c8-26 40-32 56-14 14-24 54-20 60 8 24-6 44 8 42 26H30c-4-12 8-22 23-20zM430 62c6-20 30-24 42-11 12-19 42-15 46 7 20-4 34 6 33 20H410c-2-10 7-17 20-16z"
		/>
	</svg>
	<svg class="hills" viewBox="0 440 1440 180" preserveAspectRatio="none" aria-hidden="true">
		<defs>
			<linearGradient id="far" x2="0" y2="1">
				<stop class="far-1" />
				<stop class="far-2" offset="1" />
			</linearGradient>
			<linearGradient id="near" x2=".3" y2="1">
				<stop class="near-1" />
				<stop class="near-2" offset="1" />
			</linearGradient>
		</defs>
		<path fill="url(#far)" d="M0 505c170-52 330-62 520-26s330 34 520-14 290-44 400-24v179H0z" />
		<path fill="url(#near)" d="M0 548c220 34 420 22 660-22s520-62 780-6v100H0z" />
	</svg>

	<div class="inner">
		<div class="intro">
			<h1>{site.name}</h1>
			<p class="roles">Web developer, DevOps and cloud engineer</p>
			{#if site.openToWork}<p><a class="open" href="#contact">Open to work</a></p>{/if}
			<p>
				I build applications end to end: the pages people click through, and the systems and
				infrastructure that keep them running.
			</p>
			<p class="actions">
				<a class="button" href="#work">See my work</a>
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external URL -->
				<a class="button" href={site.cv}>Download CV</a>
			</p>
		</div>

		<Window title="Command Prompt">
			<div class="screen">
				<p><b>guest@yerdz</b>:~$ cat now.txt</p>
				<ul>
					{#each current as job (job.period)}
						<li>{job.role}<br /><i>{job.org}, {job.period}</i></li>
					{/each}
				</ul>
				<p><b>guest@yerdz</b>:~$ <span class="cursor" aria-hidden="true">_</span></p>
			</div>
		</Window>
	</div>
</header>

<style>
	header {
		position: relative;
		isolation: isolate;
		overflow: clip;
		background: linear-gradient(
			light-dark(#1a52b5, #060a1c),
			light-dark(#2f6cc8, #14224a) 62%,
			light-dark(#a9d0f5, #33508a) 86%
		);
		color: #fff;
	}

	.sky,
	.hills {
		position: absolute;
		z-index: -1;
	}

	.sky {
		display: none;
		top: 0;
		left: 50%;
		width: 40rem;
	}

	.hills {
		bottom: 0;
		width: 100%;
		height: 36%;
	}

	.far-1 {
		stop-color: light-dark(#8cc152, #2b5a4a);
	}
	.far-2 {
		stop-color: light-dark(#4f9a35, #16382f);
	}
	.near-1 {
		stop-color: light-dark(#6fb23c, #1f4a3a);
	}
	.near-2 {
		stop-color: light-dark(#2f7d27, #0d2620);
	}

	.night {
		fill: light-dark(transparent, #f3efd2);
	}

	.cloud {
		fill: light-dark(rgb(255 255 255 / 80%), rgb(150 170 215 / 16%));
	}

	.inner {
		display: grid;
		gap: var(--space-3) var(--space-4);
		max-width: 76rem;
		margin-inline: auto;
		padding: clamp(2rem, 6vw, 4.5rem) var(--gutter) clamp(3rem, 9vw, 7.5rem);
	}

	.intro {
		display: grid;
		gap: 0.75rem;
		align-content: start;
		max-width: 36rem;
	}

	h1 {
		font-size: clamp(2.1rem, 1.3rem + 3.4vw, 3.4rem);
		text-shadow: 2px 2px 0 rgb(0 20 70 / 45%);
	}

	.roles {
		font: 700 clamp(1.1rem, 1rem + 0.6vw, 1.4rem) / 1.3 var(--font-title);
	}

	/* A notification balloon, as the system tray used to show. */
	.open {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.3rem 0.75rem;
		border: 1px solid #000;
		border-radius: 7px;
		background: #ffffe1;
		color: #000;
		font-weight: 700;
	}

	.open::before {
		content: '';
		width: 0.625rem;
		height: 0.625rem;
		border-radius: 50%;
		background: #3c9a3c;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		margin-top: 0.5rem;
	}

	.screen {
		display: grid;
		gap: 0.75rem;
		padding: 0.9rem 1rem 1.1rem;
		background: #0b0b0b;
		color: #dcdcdc;
		font: 0.875rem/1.55 var(--font-mono);
	}

	.screen ul {
		display: grid;
		gap: 0.6rem;
	}

	b {
		color: #7ddb6f;
		font-weight: 400;
	}

	i {
		color: #a9a9a9;
		font-style: normal;
	}

	.cursor {
		animation: blink 1.1s steps(1) 4;
	}

	@keyframes blink {
		50% {
			opacity: 0;
		}
	}

	@media (min-width: 56rem) {
		.sky {
			display: block;
		}

		.inner {
			grid-template-columns: minmax(0, 1fr) 25rem;
			align-items: center;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.cursor {
			animation: none;
		}
	}
</style>

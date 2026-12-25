<script lang="ts">
	import Footer from '$lib/components/Footer.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import Marquee from '$lib/components/Marquee.svelte';
	import ProjectList from '$lib/components/ProjectList.svelte';
	import Section from '$lib/components/Section.svelte';
	import BlueScreen from '$lib/components/BlueScreen.svelte';
	import Window from '$lib/components/Window.svelte';
	import Taskbar from '$lib/components/Taskbar.svelte';
	import TaskPane from '$lib/components/TaskPane.svelte';
	import { jobs, skills } from '$lib/data/career';
	import { personalProjects, workProjects } from '$lib/data/projects';
	import { site } from '$lib/data/site';
	import enhance from '$lib/enhance.js?raw';
	import secret from '$lib/secret.js?raw';
	import windows from '$lib/windows.js?raw';

	const ogImage = `${site.url}og-image.png`;

	// Tells search engines who this page is about.
	const person = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: site.name,
		url: site.url,
		jobTitle: jobs.filter((job) => job.current).map((job) => job.role),
		sameAs: [site.github, site.linkedin]
	});

	// type=module defers the script and keeps its names out of the global scope.
	const scripts =
		`<script type="application/ld+json">${person}<` +
		`/script><script type="module">${windows}<` +
		`/script><script type="module">${secret}<` +
		`/script><script type="module">${enhance}<` +
		'/script>';
</script>

<svelte:head>
	<title>{site.title}</title>
	<meta name="description" content={site.description} />
	<link rel="canonical" href={site.url} />
	<!-- Link previews. Twitter/X falls back to the og: tags for the rest. -->
	<meta property="og:type" content="website" />
	<meta property="og:url" content={site.url} />
	<meta property="og:title" content={site.title} />
	<meta property="og:description" content={site.description} />
	<meta property="og:image" content={ogImage} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- our own code and data, inlined at build time -->
	{@html scripts}
</svelte:head>

<Hero />
<Marquee
	text="Welcome to my corner of the internet, and thanks for stopping by. No loading screen, no pop-ups, and the background MIDI is off."
/>

<div class="explorer">
	<TaskPane />
	<main>
		<!-- eslint-disable svelte/no-navigation-without-resolve -- external URLs -->
		<Section id="about" heading="About">
			<div class="prose">
				<p>
					I have worked across games, web and cloud infrastructure for more than 10 years. Most of
					that is the part behind the page: accounts and permissions, document uploads, reporting,
					and the infrastructure that keeps it all running. At IFELSE I co-planned architecture with
					the CTO and supported every developer there.
				</p>
				<p>
					I use AI coding tools every day, with code review, tests and CI checks before anything
					ships.
				</p>
				<p>
					I started with Unity3D games and AR/VR experiments, back when &lt;marquee&gt; tags shipped
					without irony. I still prefer things that are simple and work over things that are
					impressive and fragile.
				</p>
				<ul>
					<li>
						<b>NASA Space Apps Challenge 2018.</b> I led the VR side of Mars2Earth VR. Our team,
						<a
							href="https://2018.spaceappschallenge.org/challenges/universe-beauty-and-wonder/virtual-space-exploration/teams/pci-seaversity-vr/"
							>PCI Seaversity VR</a
						>, became a Global Nominee from
						<a
							href="https://2018.spaceappschallenge.org/locations/makati-city-bonifacio-global-city/"
							>Makati / BGC</a
						>
						and was
						<a href="https://www.youtube.com/watch?v=_VMjFPb09y4">covered on ABS-CBN’s Bandila</a>.
					</li>
					<li>
						<b>Rocky Linux.</b> When CentOS 8 reached its early end of life, I moved our Seaversity
						and PCI servers to <a href="https://rockylinux.org/">Rocky Linux</a> at its 2021 launch. I
						also sat in on its Testing Team’s meetings in 2021–22 to learn how a distribution gets tested
						and released.
					</li>
				</ul>
			</div>
		</Section>

		<Section heading="Experience">
			<ol class="jobs">
				{#if site.openToWork}
					<li class="open">
						<p class="period">Now</p>
						<div>
							<h3>Open to work</h3>
							<p>Looking for my next team. <a href="#contact">Send me a message</a>.</p>
						</div>
					</li>
				{/if}
				{#each jobs as job (job.period)}
					<li class:current={job.current}>
						<p class="period">{job.period}</p>
						<div>
							<h3>{job.role}, {job.org}</h3>
							<p>{job.summary}</p>
						</div>
					</li>
				{/each}
				<li>
					<p class="period">The start</p>
					<div>
						<h3>BS Computer Science, EARIST</h3>
					</div>
				</li>
			</ol>
		</Section>

		<Section
			id="work"
			heading="Selected work"
			note="Products I have worked on in my full-time and contract jobs. A lot stays off this page under NDA, and I am happy to walk through more in a call."
		>
			<ProjectList projects={workProjects} more="More work" />
		</Section>

		<Section
			id="projects"
			heading="Personal projects"
			note="Built and maintained on my own time, outside my jobs."
		>
			<ProjectList projects={personalProjects} more="More personal projects" />
		</Section>

		<Section heading="Skills">
			<Window title="Skills Properties">
				<div class="properties">
					<!-- Plain radio buttons and CSS: "All" is on at first, the rest narrow the list. -->
					<fieldset class="tabs">
						<legend>Show</legend>
						<label><input type="radio" name="skills" checked />All</label>
						{#each skills as group (group.name)}
							<label><input type="radio" name="skills" />{group.name}</label>
						{/each}
					</fieldset>
					<dl class="skills">
						{#each skills as group (group.name)}
							<div>
								<dt>{group.name}</dt>
								<dd>{group.items.join(', ')}</dd>
							</div>
						{/each}
					</dl>
				</div>
			</Window>
		</Section>

		<Section id="contact" heading="Contact" note="Have a system to build, move or untangle?">
			<p class="email"><a id="email" href="mailto:{site.email}">{site.email}</a></p>
			<p class="actions">
				<button id="copy" class="button" type="button" hidden> Copy email </button>
				<a class="button" href={site.linkedin}>LinkedIn</a>
				<a class="button" href={site.github}>GitHub</a>
				<a class="button" href={site.cv}>Download CV</a>
				<span id="copied" role="status"></span>
			</p>
			<p id="message-sent" class="result" role="status">Thanks! Your message was sent.</p>
			<p id="message-failed" class="result" role="alert">
				Your message was not sent. Go back to get your text, then try again in a minute or use the
				email address above.
			</p>
			<form id="contact-form" action={site.contactForm} method="post">
				<label>Your name <input name="name" autocomplete="name" maxlength="100" required /></label>
				<label>
					Your email <input
						name="email"
						type="email"
						autocomplete="email"
						maxlength="200"
						required
					/>
				</label>
				<label class="wide">
					Message <textarea name="message" rows="5" minlength="10" maxlength="5000" required
					></textarea>
				</label>
				<!-- Bots fill this in; people never see it. -->
				<input name="website" tabindex="-1" autocomplete="off" aria-hidden="true" hidden />
				<!-- enhance.js puts the spam check here once someone starts on the form. -->
				<div id="human" class="wide" data-sitekey={site.turnstileKey}></div>
				<p class="wide">
					<button class="button">Send message</button>
					<span id="sending" role="status"></span>
				</p>
				<noscript>
					The spam check needs JavaScript. Without it, please write to the email address above.
				</noscript>
			</form>
		</Section>
		<!-- eslint-enable svelte/no-navigation-without-resolve -->
	</main>
</div>

<Footer />
<Taskbar />
<BlueScreen />

<style>
	main {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: var(--space-4);
		padding: var(--space-3) var(--gutter) var(--space-4);
	}

	.prose,
	.prose ul {
		display: grid;
		gap: var(--space-2);
		max-width: 44rem;
	}

	h3 {
		font-size: 1.0625rem;
	}

	.jobs {
		max-width: 54rem;
	}

	/* A timeline: each entry draws its own dot and the line down to the next. */
	.jobs li {
		position: relative;
		display: grid;
		gap: 0 var(--space-3);
		padding: 0 0 var(--space-2) 1.75rem;
	}

	.jobs li::before {
		content: '';
		position: absolute;
		top: 0.375rem;
		left: 0;
		z-index: 1;
		width: 0.75rem;
		height: 0.75rem;
		border: 2px solid var(--luna-lit);
		border-radius: 50%;
		background: var(--bg);
	}

	.jobs li:not(:last-child)::after {
		content: '';
		position: absolute;
		inset: 0.75rem auto -0.375rem calc(0.375rem - 1px);
		border-left: 2px solid var(--luna-lit);
	}

	.jobs .current::before {
		background: var(--luna-lit);
	}

	.jobs .open::before {
		border-color: #3c9a3c;
		background: #3c9a3c;
	}

	.jobs div p,
	.period {
		color: var(--fg-dim);
		font-size: 0.9375rem;
	}

	:is(.current, .open) .period {
		color: var(--heading);
		font-weight: 700;
	}

	.properties {
		padding: var(--space-2);
		background: var(--face);
	}

	.tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0 2px;
		margin: 0;
		padding: 0;
		border: 0;
		font-size: 0.875rem;
	}

	/* For screen readers only. */
	legend,
	.tabs input {
		position: absolute;
		opacity: 0;
		pointer-events: none;
	}

	.tabs label {
		position: relative;
		display: grid;
		align-items: center;
		min-height: 2.25rem;
		padding-inline: 0.75rem;
		border: 1px solid var(--border);
		border-bottom: 0;
		border-radius: 4px 4px 0 0;
		background: var(--face);
		cursor: pointer;
	}

	.tabs label:is(:hover, :has(:checked)) {
		box-shadow: inset 0 3px 0 #e59700;
	}

	.tabs label:has(:checked) {
		background: var(--panel);
	}

	.tabs label:has(:focus-visible) {
		outline: 2px solid var(--link);
		outline-offset: -4px;
	}

	/* Tab n + 1 shows group n: add a line here when a group is added. */
	.properties:has(label:nth-of-type(2) :checked) .skills > :not(:nth-child(1)),
	.properties:has(label:nth-of-type(3) :checked) .skills > :not(:nth-child(2)),
	.properties:has(label:nth-of-type(4) :checked) .skills > :not(:nth-child(3)),
	.properties:has(label:nth-of-type(5) :checked) .skills > :not(:nth-child(4)),
	.properties:has(label:nth-of-type(6) :checked) .skills > :not(:nth-child(5)),
	.properties:has(label:nth-of-type(7) :checked) .skills > :not(:nth-child(6)) {
		display: none;
	}

	.skills {
		padding: var(--space-2);
		border: 1px solid var(--border);
		background: var(--panel);
		display: grid;
		gap: var(--space-2) var(--space-3);
	}

	dt {
		font: 700 1.0625rem var(--font-title);
	}

	dd {
		color: var(--fg-dim);
	}

	.email {
		font: 700 clamp(1.25rem, 1rem + 1.6vw, 2rem) / 1.2 var(--font-title);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem;
	}

	form {
		display: grid;
		gap: var(--space-2);
		max-width: 44rem;
	}

	label {
		display: grid;
		gap: 0.25rem;
		font-weight: 700;
	}

	:is(input, textarea) {
		width: 100%;
		padding: 0.5rem;
		border: 1px solid light-dark(#4f77a3, #7088bd);
		background: var(--bg);
		color: var(--fg);
		font: 1rem var(--font-ui);
		resize: vertical;
	}

	form .button {
		justify-self: start;
	}

	/* The form service sends visitors back to one of these. */
	.result {
		display: none;
		padding: 0.5rem 0.75rem;
		border: 1px solid var(--border);
		background: var(--face);
	}

	.result:target {
		display: block;
	}

	@media (min-width: 40rem) {
		form {
			grid-template-columns: 1fr 1fr;
		}

		.wide {
			grid-column: 1 / -1;
		}

		.skills {
			grid-template-columns: 1fr 1fr;
		}

		.jobs li {
			grid-template-columns: 11rem minmax(0, 1fr);
		}
	}

	@media (min-width: 64rem) {
		.explorer {
			display: grid;
			grid-template-columns: 17rem minmax(0, 1fr);
		}

		main {
			max-width: 70rem;
			padding-inline: var(--space-4);
		}
	}
</style>

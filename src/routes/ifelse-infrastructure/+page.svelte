<script lang="ts">
	import Section from '$lib/components/Section.svelte';
	import Taskbar from '$lib/components/Taskbar.svelte';
	import Window from '$lib/components/Window.svelte';
	import closeScript from '$lib/close.js?raw';
	import windows from '$lib/windows.js?raw';
	import { site } from '$lib/data/site';

	const title = 'Case study: cleaning up a company’s cloud';
	const description = 'How I made IFELSE’s infrastructure smaller, safer and easier to take over.';
	const url = `${site.url}ifelse-infrastructure`;
</script>

<svelte:head>
	<title>{title} — Ricardo De Guzman Jr.</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<meta property="og:type" content="article" />
	<meta property="og:url" content={url} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content="{site.url}og-image.png" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<main>
	<!-- eslint-disable svelte/no-navigation-without-resolve -- plain links, no client router -->
	<p><a href="/#work">Back to my work</a></p>
	<Window title="IFELSE" close="/#work">
		<article>
			<header>
				<h1>{title}</h1>
				<p>{description}</p>
			</header>

			<Section heading="The problem">
				<p>
					IFELSE builds many products, and each one left something behind: idle servers, old build
					machines, open ports, and code in two places. The company paid for things nobody used, and
					it was hard to see what was safe to remove.
				</p>
			</Section>

			<Section heading="What I did">
				<ul>
					<li>
						<b>Listed everything first.</b> I wrote read-only scripts that find unused AWS resources,
						and a register of every service: what it does, where it runs, who owns it and how it is backed
						up.
					</li>
					<li>
						<b>Checked before removing.</b> I looked at logins, traffic and connections, then kept a snapshot
						or a copy of the settings, with steps to bring things back.
					</li>
					<li>
						<b>Put the code in one place.</b> I went through 33 AWS CodeCommit repositories. 13 were already
						on GitHub and one was empty. I moved the other 19 and checked every branch and tag.
					</li>
					<li>
						<b>Used our own server.</b> Most internal and robotics services run on one machine with Incus,
						ZFS and Dokploy, next to AWS for the products that need it.
					</li>
					<li>
						<b>Closed the doors.</b> I removed unused public ports and old access. Servers talk over a
						private Tailscale network, with its rules kept in Git.
					</li>
				</ul>
			</Section>

			<Section heading="The result">
				<ul>
					<li>A lower monthly AWS bill, and fewer servers to patch and watch.</li>
					<li>Everything from CodeCommit is now on GitHub, in one place.</li>
					<li>
						Daily database backups to S3 for the main services. I restored one into a clean database
						to prove it works: 163 tables, with 2.4 million rows in the largest.
					</li>
					<li>Alerts that reach a person, tested from end to end.</li>
				</ul>
			</Section>

			<Section heading="What I learned">
				<p>
					Deleting is the easy part. Most of the work is proving that nobody needs a thing, and
					being able to bring it back if you are wrong.
				</p>
			</Section>

			<p class="actions">
				<a class="button" href="/#contact">Contact me</a>
				<a class="button" href="/#work">More of my work</a>
			</p>
		</article>
	</Window>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
</main>
<Taskbar home="/" />
<!-- eslint-disable-next-line svelte/no-at-html-tags -- our own code, inlined at build time -->
{@html `<script type="module">${windows}<` +
	`/script><script type="module">${closeScript}<` +
	'/script>'}

<style>
	main {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: var(--space-2);
		max-width: 50rem;
		margin: var(--space-3) auto var(--space-4);
		padding-inline: var(--gutter);
	}

	main:has(:global([data-max])) {
		max-width: none;
	}

	article {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: var(--space-3);
		padding: var(--space-3) var(--space-2);
	}

	header {
		display: grid;
		gap: var(--space-1);
	}

	h1 {
		color: var(--heading);
		font-size: 1.75rem;
	}

	ul {
		display: grid;
		gap: 0.75rem;
		padding-left: 1.25rem;
		list-style: square;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-1);
	}

	@media (min-width: 40rem) {
		article {
			padding: var(--space-3);
		}
	}
</style>

export const site = {
	// No-break spaces keep the surname on one line.
	name: 'Ricardo De\u00a0Guzman\u00a0Jr.',
	title: 'Ricardo De Guzman Jr. — Web Developer / DevOps / Cloud Engineer',
	description:
		'Web developer, DevOps and cloud engineer. Full-stack builds, from the interface to the infrastructure underneath it.',
	url: 'https://ric.svnts.xyz/',
	email: 'ricdeguzman@svnts.xyz',
	github: 'https://github.com/ric-dg',
	linkedin: 'https://www.linkedin.com/in/deguzmanricardo016/',
	source: 'https://github.com/ric-dg/portfolio',
	/** Shows "Open to work" at the top and in Experience. */
	openToWork: true,
	// Google Drive file. Upload a new version there and this link stays the same.
	cv: 'https://drive.google.com/uc?export=download&id=1TfHAEhw9ZozDDdmFpJX2abATWAX4h5a3',
	// Emails the message to me. Source: workers/contact in the svnts-portfolio repo.
	contactForm: 'https://contact.svnts.xyz/',
	/** Public half of the Cloudflare Turnstile widget that keeps bots out of the form. */
	turnstileKey: '0x4AAAAAAG_V64vu3aBJyx_X'
};

/** Page sections, in order. Drives the taskbar. */
export const sections = [
	{ id: 'about', label: 'About' },
	{ id: 'work', label: 'Work' },
	{ id: 'projects', label: 'Projects' },
	{ id: 'contact', label: 'Contact' }
];

/** Teammates' portfolios, linked as a webring in the footer. */
export const webring = [
	{ name: 'Ronnel Suan', url: 'https://rsu.exe.svnts.xyz/' },
	{ name: 'Kurt Duane', url: 'https://www.kurtduane.dev/' },
	{ name: 'Alyssa', url: 'https://ascdesigns.svnts.xyz/' }
];

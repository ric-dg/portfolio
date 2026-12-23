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
	// TODO: replace with the Google Docs PDF link (see README), then delete the file.
	cv: '/ricardo-de-guzman-cv.pdf'
};

/** Page sections, in order. Drives the taskbar. */
export const sections = [
	{ id: 'about', label: 'About' },
	{ id: 'work', label: 'Work' },
	{ id: 'projects', label: 'Projects' },
	{ id: 'contact', label: 'Contact' }
];

/** Teammates' portfolios, linked as a webring in the footer. */
export const webring = {
	previous: { name: 'Ronnel Suan', url: 'https://rsu.exe.svnts.xyz/' },
	next: { name: 'Alyssa', url: 'https://ascdesigns.svnts.xyz/' }
};

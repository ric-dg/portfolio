import type { Job, SkillGroup } from '$lib/types';

// A short version of the CV, which lives on Google Drive. Update them together.
export const jobs: Job[] = [
	{
		org: 'IFELSE Korea',
		role: 'Senior Full-Stack Developer (part-time)',
		period: 'From Jan 2027',
		summary: 'Continuing with IFELSE part-time, on development and infrastructure.',
		current: true
	},
	{
		org: 'KargaX',
		role: 'Head of Product',
		period: 'May 2026 – now',
		summary:
			'Moving logistics operations off spreadsheets and onto automated internal systems, and running the cloud infrastructure behind them.',
		current: true
	},
	{
		org: 'IFELSE Philippines',
		role: 'Senior Full-Stack Developer',
		period: 'Jun 2025 – Dec 2026',
		summary:
			'Architecture support across flagship products and global clients, including LG’s OTA platform. Ran the cloud and on-premises infrastructure behind the company’s products.'
	},
	{
		org: 'IFELSE Philippines',
		role: 'Full-Stack Developer (contractual)',
		period: 'Sep 2024 – Jun 2025',
		summary:
			'LG battery storage software in C++, AWS cost and security work, and faster build pipelines.'
	},
	{
		org: 'Seaversity',
		role: 'Chief Technology Officer',
		period: 'Apr 2021 – Mar 2025',
		summary:
			'Ran technical operations: servers on-premises and on AWS, containers, deployments, and automation.'
	},
	{
		org: 'PCI Tech Center (Philippine Cyber Institute)',
		role: 'DevOps Engineer / Consultant',
		period: 'Dec 2021 – Jun 2022',
		summary: 'Set up AWS infrastructure for new clients.'
	},
	{
		org: 'PCI Tech Center (Philippine Cyber Institute)',
		role: 'Software, Game and DevOps Engineer',
		period: 'Aug 2018 – Apr 2021',
		summary: 'Moved the company’s web apps to AWS, and built games, VR and AR in Unity3D.'
	},
	{
		org: 'Cyberwhiz Innovation & Solutions',
		role: 'Software Developer',
		period: 'Aug 2015 – Nov 2017',
		summary: 'Unity3D apps: school attendance with SMS, an AR coloring book, a hologram game.'
	}
];

export const skills: SkillGroup[] = [
	{
		name: 'Cloud and DevOps',
		items: [
			'AWS',
			'Terraform',
			'Docker',
			'Podman',
			'Proxmox',
			'GitHub Actions',
			'Jenkins',
			'AWS CodePipeline'
		]
	},
	{
		name: 'Web and software',
		items: [
			'SvelteKit',
			'NestJS',
			'Nuxt',
			'Vue',
			'Next.js',
			'React',
			'Remix',
			'Rust',
			'Go',
			'C++',
			'Python'
		]
	},
	{
		name: 'Systems',
		items: ['Linux administration', 'SELinux', 'Bash and Fish scripting', 'Security patching']
	},
	{
		name: 'Data',
		items: ['PostgreSQL', 'MySQL / MariaDB', 'SQLite', 'MongoDB', 'Redis', 'Memcached']
	},
	{
		name: 'AI',
		items: [
			'AI-assisted development',
			'Local LLMs (Ollama, vLLM)',
			'Model quantization',
			'RAG',
			'Prompt engineering'
		]
	},
	{
		name: 'Product',
		items: ['Roadmaps', 'MVP prototyping', 'Logistics automation', 'Investor pitching']
	}
];

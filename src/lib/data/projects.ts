import type { Project } from '$lib/types';
import enrollmentSystem from '$lib/assets/projects/enrollment-system.png?w=1280;640&enhanced';
import aumDashboard from '$lib/assets/projects/aum-dashboard.png?w=1280;640&enhanced';
import homenvrStatus from '$lib/assets/projects/homenvr-status.png?w=1280;640&enhanced';

// Work from my jobs and personal projects stay in separate lists so hobby projects
// never dilute the professional track record. `featured` decides which ones get
// a full card; the rest are rows in the details list. Order here = order on page.
export const workProjects: Project[] = [
	{
		title: 'KargaX — legacy-to-automated logistics platform',
		featured: true,
		org: 'KargaX',
		role: 'Head of Product, full-stack + cloud',
		kind: 'Web platform',
		summary:
			'Own the product roadmap moving trucking and logistics operations off fragmented spreadsheet workflows onto a scalable, automated system – reporting, SLA tracking, and account management, end to end. I also built and run the cloud infrastructure and deployments behind the company’s systems.',
		stack: ['SvelteKit', 'NestJS', 'PostgreSQL']
	},
	{
		title: 'PLUX — digital asset wallet platform',
		featured: true,
		org: 'IFELSE',
		role: 'Full-stack + cloud',
		kind: 'Web platform',
		summary:
			'Wallet, trading and staking platform, now moving from custodial to MPC wallets. I planned the architecture with the technical lead, built and debugged the API and web apps – including push notifications, offline screens and app store releases – and ran the AWS infrastructure and deployments.',
		stack: ['NestJS', 'SvelteKit', 'PostgreSQL', 'AWS ECS']
	},
	{
		title: 'IFELSE — cloud and server infrastructure',
		featured: true,
		org: 'IFELSE',
		role: 'DevOps + Cloud',
		kind: 'Infrastructure',
		summary:
			'Ran and improved the infrastructure behind IFELSE’s products, on AWS and on our own servers: deployments, networking, databases, backups, monitoring and costs, from development to production.',
		stack: ['AWS', 'Dokploy', 'Incus', 'Tailscale', 'Cloudflare', 'GitHub Actions'],
		caseStudy: '/ifelse-infrastructure'
	},
	{
		title: 'LG OTA Platform — AWS cloud migration & CI/CD',
		featured: true,
		org: 'IFELSE',
		role: 'DevOps + Cloud',
		kind: 'Infrastructure',
		summary:
			'Co-authored the planning and migration of LG’s OTA platform AWS infrastructure to IFELSE’s account – re-provisioned ECS clusters, tightened IAM policies, and overhauled build pipelines for faster, more reliable deployments.',
		stack: ['AWS ECS', 'IAM', 'Docker']
	},
	{
		title: 'LG Energy Storage System (ESS) tooling',
		featured: true,
		org: 'IFELSE',
		role: 'Full-stack + embedded',
		kind: 'Software',
		summary:
			'Updated and debugged Device Management Client and CLI tools for battery energy storage systems, across Windows-based (Gen 1/2) and Linux-based (Gen 3) generations. Also wrote a Rust compatibility shim replacing a Windows-only proprietary SDK dependency, so the client can be built natively for Linux.',
		stack: ['C++', 'Rust', 'Linux / Windows']
	},
	{
		title: 'AI Task Management',
		org: 'IFELSE',
		role: 'Planning, full-stack + cloud',
		kind: 'Web platform',
		summary:
			'Multi-tenant platform where AI agents read HR and Jira data to assess workload, estimate tasks and report on each day. I rebuilt its containers and production deployment, kept its packages secure, and helped plan, build and debug it.',
		stack: ['NestJS', 'Next.js', 'LangGraph', 'RabbitMQ']
	},
	{
		title: 'Digi-job — talent and hiring platform',
		org: 'IFELSE',
		role: 'Planning, full-stack + cloud',
		kind: 'Web platform',
		summary:
			'Microservices platform that takes professionals from resume to signed contract, with AI resume parsing and separate portals for clients, talent and admins. I overhauled the builds and deployments of its services and portals, and helped plan, build and debug it.',
		stack: ['NestJS', 'Next.js', 'RabbitMQ', 'AWS ECS']
	},
	{
		title: 'Lexphere — SaaS for law firms',
		org: 'IFELSE',
		role: 'Cloud + DevOps',
		kind: 'Web platform',
		summary:
			'Multi-tenant SaaS platform for law firms – handled the AWS infrastructure, containers and deployment pipeline across its microservices.',
		stack: ['AWS', 'SvelteKit', 'CI/CD']
	},
	{
		title: 'Enrollment Management System',
		org: 'Seaversity',
		role: 'Full-stack + DevOps',
		kind: 'Web platform',
		summary:
			'Course enrollment and admin platform for vocational/maritime training providers – course catalog, scheduling, payments, and an admin console for managing training programs end to end. I set up its deployments, email and updates for each institution.',
		stack: ['Nuxt', 'NestJS', 'PostgreSQL'],
		image: enrollmentSystem,
		variants: ['MTI', 'PMMA', 'STI', 'USMC', 'STIA']
	},
	{
		title: 'AGV Fleet Integration Middleware',
		featured: true,
		org: 'IFELSE',
		role: 'Systems + Robotics',
		kind: 'Robotics',
		summary:
			'Middleware bridging a Manufacturing Execution System (Oracle), an autonomous robot fleet (Bear Robotics ACS), and PLC hardware – real-time order dispatch, hardware polling with retry/circuit-breaker logic, and a live operations dashboard. Ported from an original C# implementation to Go, then rewritten again in Rust for cross-platform deployment.',
		stack: ['Rust', 'Oracle', 'Industrial protocols']
	},
	{
		title: 'Tour Guide Robot Platform',
		org: 'IFELSE',
		role: 'Full-stack',
		kind: 'Robotics',
		summary:
			'API, staff dashboard and Android app for guide robots that answer visitors by voice. I worked across all three, and built most of the Rust service that turns spoken requests into answers and robot actions with Gemini.',
		stack: ['Rust', 'NestJS', 'SvelteKit', 'Kotlin', 'Gemini']
	},
	{
		title: 'Task Chain — robot workflow planner',
		org: 'IFELSE',
		role: 'Backend + DevOps',
		kind: 'Robotics',
		summary:
			'Platform for planning the work of autonomous mobile robots, with versioned scenarios, flow graphs and routes. I worked on the Rust API, its tests and its deployment, and set up the shared repository for the customer and admin apps.',
		stack: ['Rust', 'PostgreSQL', 'SvelteKit']
	},
	{
		title: 'Terraform State Server',
		org: 'IFELSE',
		role: 'DevOps',
		kind: 'Infrastructure',
		summary:
			'Self-hosted remote state backend for Terraform, built from scratch rather than depending on a managed service – state locking and storage for infrastructure-as-code pipelines.',
		stack: ['Go', 'Terraform', 'Infrastructure']
	},
	{
		title: 'New Era Cap — VIP Customer Management System',
		org: 'Freelance',
		role: 'Full-stack',
		kind: 'Web platform',
		summary:
			'VIP customer management system for New Era Cap Philippines (hats and apparel retail) – customer accounts and membership/loyalty tracking, deployed live in 2023.',
		stack: ['NestJS', 'Nuxt 3'],
		note: 'Site no longer live'
	}
];

export const personalProjects: Project[] = [
	{
		title: 'Attendance System — used by KargaX AUM',
		featured: true,
		role: 'Full-stack',
		kind: 'Web platform',
		summary:
			'My own white-label attendance platform, built from scratch and used by KargaX AUM. Each organization gets its own branding and rules, in an installable phone app – clock-in rules, leave, overtime and reports. Started in TypeScript with chat bots, then rewritten in Rust as one program for the API and the web pages.',
		stack: ['Rust', 'PostgreSQL', 'PWA'],
		image: aumDashboard
	},
	{
		title: 'HomeNVR',
		featured: true,
		role: 'Systems',
		kind: 'Software',
		summary:
			'Cross-platform, self-hosted NVR – a single static Go daemon replacing fragile Python glue: process supervision, motion/sound-gated recording, and a browser-based control panel.',
		stack: ['Go', 'Embedded panel', 'Cross-platform'],
		image: homenvrStatus,
		link: 'https://github.com/ric-dg/homenvr'
	},
	{
		title: 'TofuStack',
		role: 'Full-stack',
		kind: 'Web platform',
		summary:
			'Opinionated SvelteKit starter – a Hono API mounted directly on SvelteKit’s catch-all route instead of a separate backend, with Drizzle, PASETO auth, and dependency injection via TSyringe.',
		stack: ['SvelteKit', 'Hono', 'Drizzle'],
		link: 'https://github.com/ric-dg/TofuStack-bunified'
	},
	{
		title: 'reknix',
		role: 'Full-stack',
		kind: 'Games',
		summary:
			'Open-source, self-hostable game analytics – a Rust (axum + sqlx) event-ingest server with Prometheus metrics and an OpenAPI-generated TypeScript client, feeding a SvelteKit dashboard.',
		stack: ['Rust', 'PostgreSQL', 'SvelteKit'],
		link: 'https://github.com/reknix/reknix'
	},
	{
		title: 'Multi-Game Studio Framework',
		role: 'Game dev + Rust',
		kind: 'Games',
		summary:
			'A shared Rust core (gdext bindings, deterministic board/progression/scoring, 23 unit tests) meant to back a whole line of Godot games, not just one. Reference game exports to both Windows and signed Android APK.',
		stack: ['Rust', 'Godot', 'GDExtension'],
		wip: true
	},
	{
		title: 'Home Kubernetes GitOps Cluster',
		role: 'Systems + DevOps',
		kind: 'Infrastructure',
		summary:
			'GitOps-managed Kubernetes cluster for a home lab – load balancing and ingress with automated TLS, a full observability stack, all declaratively managed and synced via ArgoCD. Doubles as a dev workspace and a place to test-drive Linux distros.',
		stack: ['Kubernetes', 'ArgoCD', 'GitOps']
	},
	{
		title: 'Bida Juan(a)',
		role: 'Game dev',
		kind: 'Games',
		summary:
			'A historical RPG exploring Filipino games and culture (Larong Pinoy), from early in my career – before the pivot into web and infrastructure work.',
		stack: ['Unity3D', 'Game design'],
		link: 'https://youtu.be/SVjXTlFarOw'
	}
];

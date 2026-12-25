import type { Picture } from '@sveltejs/enhanced-img';

export interface Project {
	title: string;
	/** Company the work was done for. Omitted on personal projects. */
	org?: string;
	role: string;
	/** The Type column in the folder list. */
	kind: 'Web platform' | 'Robotics' | 'Infrastructure' | 'Software' | 'Games';
	summary: string;
	stack: string[];
	/** Shown as a full card instead of a row in the details list. */
	featured?: boolean;
	/** NDA-safe screenshot, imported with `?w=1280;640&enhanced`. */
	image?: Picture;
	link?: string;
	/** Path of a longer page about the project on this site. */
	caseStudy?: string;
	/** Organizations running their own deployment of the same product. */
	variants?: string[];
	/** Short status line, e.g. a client site that has since gone offline. */
	note?: string;
	/** Still being built: gets the "under construction" sign. */
	wip?: boolean;
}

export interface Job {
	org: string;
	role: string;
	/** Display dates, e.g. "Jun 2025 – now". */
	period: string;
	summary: string;
	current?: boolean;
}

export interface SkillGroup {
	name: string;
	items: string[];
}

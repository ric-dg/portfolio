// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}

	// Injected at build time via vite.config.ts's `define`.
	const __BUILD_DATE__: string;

	interface Window {
		/** Cloudflare Turnstile, loaded by enhance.js. */
		turnstile: {
			render(box: HTMLElement, options: Record<string, unknown>): string;
			reset(widget: string): void;
		};
	}
}

export {};

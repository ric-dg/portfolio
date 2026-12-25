import adapter from '@sveltejs/adapter-static';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	define: {
		// Real "last updated" stamp, set once per build rather than hand-edited -
		// accurate by construction instead of a manually-maintained date that
		// silently goes stale.
		__BUILD_DATE__: JSON.stringify(
			new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Manila' })
		)
	},
	plugins: [
		// Must run before sveltekit().
		enhancedImages(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			// Inline the stylesheet: it is smaller than a second round trip is slow.
			inlineStyleThreshold: 50_000,
			adapter: adapter()
		})
	]
});

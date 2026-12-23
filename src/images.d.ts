// enhanced-img only types the bare `?enhanced` query, not one with widths.
// Kept out of app.d.ts because a wildcard module needs a file with no exports.
declare module '*&enhanced' {
	const value: import('@sveltejs/enhanced-img').Picture;
	export default value;
}

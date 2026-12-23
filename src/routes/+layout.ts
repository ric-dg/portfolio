// The page is static content: prerender it to plain HTML, and skip Svelte's
// client runtime entirely. The few interactive bits live in $lib/enhance.js.
export const prerender = true;
export const csr = false;

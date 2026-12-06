import { error, type Handle } from '@sveltejs/kit';

// The blog is hidden. Posts still live in src/lib/posts/.
// To bring it back: delete this file and restore the "Blog" link in src/routes/Header.svelte.
const HIDDEN_PREFIXES = ['/musings'];

export const handle: Handle = async ({ event, resolve }) => {
	const path = event.url.pathname;
	if (HIDDEN_PREFIXES.some((p) => path === p || path.startsWith(p + '/'))) {
		throw error(404, 'Not found');
	}
	return resolve(event);
};

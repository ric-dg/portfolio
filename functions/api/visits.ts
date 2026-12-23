// Cloudflare Pages Function: GET reads the visit count, POST adds one.
// Stores a single number in D1 and nothing about the visitor.

interface Statement {
	first(column: 'value'): Promise<number | null>;
}

interface Context {
	request: Request;
	/** D1 binding, set in the Pages project settings. */
	env: { DB?: { prepare(sql: string): Statement } };
}

const READ = "SELECT value FROM counters WHERE name = 'visits'";
// One atomic statement, so visits that arrive together are all counted.
const ADD = `INSERT INTO counters (name, value) VALUES ('visits', 1)
	ON CONFLICT (name) DO UPDATE SET value = value + 1 RETURNING value`;

const reply = (body: object, status = 200) =>
	Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

const run = async ({ env }: Context, sql: string) => {
	if (!env.DB) return reply({ error: 'Counter is not configured' }, 503);
	try {
		return reply({ visits: (await env.DB.prepare(sql).first('value')) ?? 0 });
	} catch (error) {
		console.error('visits', error);
		return reply({ error: 'Counter is unavailable' }, 503);
	}
};

export const onRequestGet = (context: Context) => run(context, READ);

export const onRequestPost = (context: Context) =>
	// Only our own page may add a visit, not other sites or plain scripts.
	context.request.headers.get('Sec-Fetch-Site') === 'same-origin'
		? run(context, ADD)
		: reply({ error: 'Forbidden' }, 403);

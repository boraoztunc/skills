---
name: sveltekit
description: Build and migrate SvelteKit 3 apps in TypeScript - routing, load functions, form actions, API routes, environment variables, errors, navigation and project config. Use when creating or editing files under src/routes, vite.config.ts or hooks, when upgrading from SvelteKit 2, or when code uses $lib, $app/stores, $env or svelte.config.js.
---

# SvelteKit 3 with TypeScript

Check `package.json` first. This skill targets `@sveltejs/kit` 3 (Node 22.17+, Svelte 5.57.1+, TypeScript 6, Vite 8). On a SvelteKit 2 project, follow that project's conventions and offer `npx sv migrate sveltekit-3` instead of mixing the two.

For components and state use `svelte-components`; for animation `svelte-motion`; for speed `sveltekit-performance`.

## New project

```bash
npx sv create my-app --template minimal --types ts
```

## What changed from SvelteKit 2

Most generated SvelteKit code in the wild is version 2. Do not write these:

| Old | SvelteKit 3 |
| --- | --- |
| `svelte.config.js` | options passed to `sveltekit()` in `vite.config.ts` |
| `$lib/thing` | `#lib/thing.js` (`imports` in `package.json`, extension required) |
| `$app/stores`, `$page` | `$app/state`, `page` (no `$`) |
| `$app/environment` | `$app/env` |
| `$env/static/private` and friends | `src/env.ts` + `$app/env/private` / `$app/env/public` |
| `base`, `assets`, `resolveRoute` | `resolve()`, `asset()` from `$app/paths` |
| `invalidateAll()` | `refreshAll()` |
| `pushState` / `replaceState` | `goto(url, { shallow: true, state })` |
| `json()`, `text()` | `Response.json()`, `new Response()` |
| `src/params/*.ts` | one `src/params.ts` using `defineParams` |

`goto` now rejects URLs that do not match a route; use `window.location.href` for external ones. External `redirect()` needs `{ external: true }`.

## Config and tsconfig

`tsconfig.json` extends `$app/tsconfig` and defines its own `include`:

```json
{
	"extends": "$app/tsconfig",
	"compilerOptions": { "strict": true },
	"include": ["src", "vite.config.ts"]
}
```

## Files

| File | Runs | Use for |
| --- | --- | --- |
| `+page.svelte` | server (SSR) and browser | UI; receives `data` and `form` |
| `+page.ts` | both | public data, no secrets |
| `+page.server.ts` | server only | database, secrets, form actions |
| `+server.ts` | server only | JSON or other non-HTML endpoints |
| `+layout(.server).ts` | as above | data shared by child routes |
| `src/lib/server/**` | server only | importing it from client code fails the build |

Always type with the generated `./$types`. Never hand-write the shape of `data`.

## Load, actions and a page

```ts
// src/lib/server/notes.ts
export interface Note {
	id: string;
	text: string;
}

// Demo store. Replace with a database; module state is shared by all users.
const notes: Note[] = [];

export const listNotes = (): Note[] => [...notes];

export function addNote(text: string): Note {
	const note = { id: crypto.randomUUID(), text };
	notes.push(note);
	return note;
}
```

```ts
// src/routes/notes/+page.server.ts
import { fail } from '@sveltejs/kit';
import { addNote, listNotes } from '#lib/server/notes.js';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = () => ({ notes: listNotes() });

export const actions: Actions = {
	default: async ({ request }) => {
		const text = String((await request.formData()).get('text') ?? '').trim();
		if (!text) return fail(400, { text, message: 'Write something first.' });
		addNote(text);
		return { message: 'Saved.' };
	}
};
```

```svelte
<!-- src/routes/notes/+page.svelte -->
<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<h1>Notes</h1>

<form method="POST" use:enhance>
	<label>
		New note
		<input name="text" autocomplete="off" />
	</label>
	<button>Add</button>
</form>

{#if form?.message}
	<p role="status">{form.message}</p>
{/if}

<ul>
	{#each data.notes as note (note.id)}
		<li>{note.text}</li>
	{/each}
</ul>
```

The form works without JavaScript; `use:enhance` upgrades it. Validate every action input on the server.

## API route

```ts
// src/routes/api/notes/+server.ts
import { error } from '@sveltejs/kit';
import { listNotes } from '#lib/server/notes.js';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = ({ url }) => {
	const limit = Number(url.searchParams.get('limit') ?? 20);
	if (!Number.isInteger(limit) || limit < 1) error(400, 'limit must be a positive integer');
	return Response.json(listNotes().slice(0, limit));
};
```

`error()` and `redirect()` throw by themselves; do not `throw` their result. The second argument of `error()` is a string.

## Environment variables

Declare every variable once. Private is the default; `public: true` exposes it to the browser.

```ts
// src/env.ts
import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	SITE_NAME: {
		public: true,
		schema: (value) => value ?? 'My app'
	},
	API_TOKEN: {
		schema: (value) => value ?? ''
	}
});
```

```ts
// src/routes/api/health/+server.ts
import { API_TOKEN } from '$app/env/private';

export const GET = () => Response.json({ configured: API_TOKEN !== '' });
```

## Page state, paths and errors

```svelte
<!-- src/lib/components/Nav.svelte -->
<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
</script>

<nav>
	<a href={resolve('/')} aria-current={page.url.pathname === resolve('/') ? 'page' : undefined}>Home</a>
</nav>
```

```svelte
<!-- src/routes/+error.svelte -->
<script lang="ts">
	import { page } from '$app/state';
</script>

<h1>{page.status}</h1>
<p>{page.error?.message}</p>
```

## Hooks

```ts
// src/hooks.server.ts
import type { Handle } from '@sveltejs/kit/hooks';

export const handle: Handle = async ({ event, resolve }) => {
	const response = await resolve(event);
	response.headers.set('x-content-type-options', 'nosniff');
	return response;
};
```

Put per-request data on `event.locals` and type it in `src/app.d.ts` under `App.Locals`. Check authorization in each `+page.server.ts`, action and `+server.ts` that needs it: a layout `load` does not protect child endpoints or actions.

## Remote functions

Still experimental in 3.x (`experimental.remoteFunctions` plus `compilerOptions.experimental.async`). Use `load` and actions unless the project has already opted in.

## Verify

```bash
npm run check   # svelte-kit sync + svelte-check
npm run build
```

Both must pass before reporting the work as done.

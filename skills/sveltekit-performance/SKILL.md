---
name: sveltekit-performance
description: Performance rules for SvelteKit and Svelte 5 - load waterfalls, streaming, prerendering, bundle size, lazy loading, images and reactivity cost. Use when writing or reviewing load functions, optimizing a slow SvelteKit page, or reducing client JavaScript.
---

# SvelteKit performance

Measure first (`npm run build` output, browser Performance panel, Lighthouse on `vite preview`), fix the largest cost, measure again. In priority order:

## 1. Remove waterfalls

Start independent work together, and call `parent()` only after starting what does not depend on it.

```ts
// src/routes/dashboard/+page.server.ts
import type { PageServerLoad } from './$types';

const getUser = async () => ({ name: 'Ada' });
const getStats = async () => ({ visits: 42 });
const getSlowReport = async () => ['row'];

export const load: PageServerLoad = async () => {
	const [user, stats] = await Promise.all([getUser(), getStats()]);

	// Not awaited: streamed to the browser when it resolves.
	const report = getSlowReport();
	report.catch(() => {});

	return { user, stats, report };
};
```

```svelte
<!-- src/routes/dashboard/+page.svelte -->
<script lang="ts">
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<h1>{data.user.name}: {data.stats.visits}</h1>

{#await data.report}
	<p>Loading report…</p>
{:then rows}
	<p>{rows.length} rows</p>
{:catch}
	<p>Report unavailable.</p>
{/await}
```

Streaming needs a platform that supports it and does not work without JavaScript.

## 2. Do less at request time

```ts
// src/routes/about/+page.ts
export const prerender = true;
```

Set `ssr = false` only for pages that cannot render on the server; it costs first paint and SEO. `csr = false` ships no JavaScript for a purely static page. Cache with `setHeaders({ 'cache-control': ... })` only for responses that are the same for everyone.

## 3. Ship less JavaScript

- Keep heavy parsing, formatting and SDKs in `+page.server.ts` or `src/lib/server`.
- Lazy-load what is not needed at first paint:

```svelte
<!-- src/lib/components/LazyChart.svelte -->
<script lang="ts">
	let show = $state(false);
</script>

<button type="button" onclick={() => (show = true)}>Show chart</button>

{#if show}
	{#await import('./CardDemo.svelte') then { default: Heavy }}
		<Heavy />
	{/await}
{/if}
```

- `data-sveltekit-preload-data="hover"` (set in the default `app.html`) hides navigation latency.
- Import submodules rather than large barrel files.

## 4. Reactivity cost

- `$state.raw` for large arrays or API payloads that are replaced, not mutated.
- `$derived` instead of `$effect` that writes state.
- Key every `{#each}` with a stable id, not the index.
- Virtualize long lists (see `pick-ui-library`).

## 5. Assets

Give images `width` and `height`. Consider `@sveltejs/enhanced-img` for local images. Do not lazy-load the LCP image. Self-host fonts and preload only the one used above the fold.

For animation jank use `animation-performance`.

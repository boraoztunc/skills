---
name: ask-sonner
description: Guide to svelte-sonner, the Svelte 5 port of the Sonner toast library - install and wire up the Toaster, pick the right toast() call, promise and loading toasts, updating, dismissing, styling and theming. Use when adding toasts to a Svelte or SvelteKit app, or when toasts don't appear, appear twice, ignore classes, sit behind a modal, or don't follow dark mode.
---

# Working with svelte-sonner

Full props are in [API.md](API.md); read it when you need an exact name or default.

## Setup

One `<Toaster />` in the root layout, then call `toast()` from client code.

```svelte
<!-- src/routes/+layout.svelte -->
<script lang="ts">
	import { Toaster } from 'svelte-sonner';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<Toaster richColors theme="system" />
{@render children()}
```

```svelte
<!-- src/lib/components/ToastDemo.svelte -->
<script lang="ts">
	import { toast } from 'svelte-sonner';

	const save = () => new Promise<{ name: string }>((done) => setTimeout(done, 500, { name: 'Plan' }));

	function upload() {
		const id = toast.loading('Uploading…');
		toast.success('Uploaded', { id });
	}
</script>

<button type="button" onclick={() => toast('Hello', { description: 'Second line' })}>Message</button>
<button type="button" onclick={upload}>Update by id</button>
<button
	type="button"
	onclick={() =>
		toast.promise(save(), {
			loading: 'Saving…',
			success: (data) => `Saved ${data.name}`,
			error: 'Could not save'
		})}
>
	Promise
</button>
<button
	type="button"
	onclick={() => toast('Archived', { action: { label: 'Undo', onClick: () => toast('Restored') } })}
>
	Action
</button>
```

`toast()` does nothing useful on the server. After a form action, show the toast from the client:

```svelte
<!-- src/lib/components/SaveForm.svelte -->
<script lang="ts">
	import { enhance } from '$app/forms';
	import { toast } from 'svelte-sonner';
</script>

<form
	method="POST"
	use:enhance={() =>
		async ({ result, update }) => {
			await update();
			if (result.type === 'success') toast.success('Saved');
			if (result.type === 'failure' || result.type === 'error') toast.error('Could not save');
		}}
>
	<button>Save</button>
</form>
```

## Differences from React Sonner

| React `sonner` | `svelte-sonner` |
| --- | --- |
| `toastOptions.classNames` | `toastOptions.classes` |
| `icons={{ success }}` | `{#snippet successIcon()}` (also `errorIcon`, `infoIcon`, `warningIcon`, `loadingIcon`, `closeIcon`) |
| `toast.custom((t) => <jsx />)` | `toast.custom(Component, { componentProps })` |
| `toast.getToasts()` | `toast.getActiveToasts()` |
| style objects | CSS strings |

## Troubleshooting

| Symptom | Cause and fix |
| --- | --- |
| Never appears | No `<Toaster />` mounted, or it is inside a conditional block |
| Appears twice | Two Toasters, or `toast()` inside an `$effect` that re-runs: call it from the event handler or pass a stable `id` |
| Classes ignored | Default styles win: use `!important` utilities, or `unstyled: true` |
| Behind a modal or clipped | Move `<Toaster />` to the root layout, outside transformed or `overflow: hidden` ancestors. A native `<dialog>` opened with `showModal()` sits above everything outside it |
| Dark mode ignored | `theme` defaults to `light`; pass `theme="system"` or `mode-watcher`'s value |
| Never closes | `duration: Infinity`, or a promise that never settles |

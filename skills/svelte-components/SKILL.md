---
name: svelte-components
description: Write Svelte 5 components in TypeScript - runes, typed props, snippets, events, bindings, context, attachments and shared state. Use when creating or editing .svelte or .svelte.ts files, converting React or Svelte 4 code to Svelte 5, or fixing effect loops and lost reactivity.
---

# Svelte 5 components in TypeScript

## Do not write Svelte 4

| Svelte 4 | Svelte 5 |
| --- | --- |
| `export let name` | `let { name } = $props()` |
| `$: double = n * 2` | `let double = $derived(n * 2)` |
| `on:click={fn}` | `onclick={fn}` |
| `<slot />` | `{@render children()}` |
| `createEventDispatcher` | callback props |
| `use:action` (still works) | `{@attach fn}` |

## From React

| React | Svelte 5 |
| --- | --- |
| `useState` | `$state` |
| `useMemo`, computed values | `$derived` / `$derived.by` |
| `useEffect` for a side effect | `$effect` (return the cleanup) |
| `useRef` for a DOM node | `bind:this` or `{@attach}` |
| `useContext` | `createContext` |
| `children`, render props | snippets |
| `className`, `clsx` | `class={['a', open && 'b']}` |
| `key` on a list | `{#each items as item (item.id)}` |

No dependency arrays, no `useCallback`, no memo wrappers.

## Typed props, snippets, callbacks

```svelte
<!-- src/lib/components/Card.svelte -->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';

	interface Props extends HTMLAttributes<HTMLElement> {
		title: string;
		children: Snippet;
		actions?: Snippet<[close: () => void]>;
		onclose?: () => void;
	}

	let { title, children, actions, onclose, class: className, ...rest }: Props = $props();
	let open = $state(true);

	function close() {
		open = false;
		onclose?.();
	}
</script>

{#if open}
	<article {...rest} class={['card', className]}>
		<h2>{title}</h2>
		{@render children()}
		{@render actions?.(close)}
	</article>
{/if}
```

```svelte
<!-- src/lib/components/CardDemo.svelte -->
<script lang="ts">
	import Card from './Card.svelte';
</script>

<Card title="Plan">
	<p>Ship the thing.</p>
	{#snippet actions(close)}
		<button type="button" onclick={close}>Dismiss</button>
	{/snippet}
</Card>
```

## Generic components and bindable props

```svelte
<!-- src/lib/components/Select.svelte -->
<script lang="ts" generics="T extends { id: string; label: string }">
	let { label, options, value = $bindable() }: { label: string; options: T[]; value?: string } = $props();
</script>

<label>
	{label}
	<select bind:value>
		{#each options as option (option.id)}
			<option value={option.id}>{option.label}</option>
		{/each}
	</select>
</label>
```

## Shared state

Runes work in `.svelte.ts` files. Export an object or class; a reassigned `$state` primitive cannot be exported directly.

```ts
// src/lib/cart.svelte.ts
import { createContext } from 'svelte';

export class Cart {
	items = $state<{ id: string; price: number }[]>([]);
	total = $derived(this.items.reduce((sum, item) => sum + item.price, 0));

	add(id: string, price: number) {
		this.items.push({ id, price });
	}
}

export const [getCart, setCart] = createContext<Cart>();
```

**SSR rule:** a module-level instance is shared by every request on the server. Create per-user state in the root layout and pass it through context (`setCart(new Cart())`), never as a global.

## Effects

Use `$effect` only to talk to something outside Svelte (DOM API, canvas, subscription). It does not run during SSR. Never use it to copy one piece of state into another; use `$derived`.

For DOM work tied to one element, prefer an attachment:

```ts
// src/lib/attachments/autofocus.ts
import type { Attachment } from 'svelte/attachments';

export const autofocus: Attachment<HTMLElement> = (node) => {
	node.focus();
};
```

## Browser-only values

```ts
// src/lib/viewport.svelte.ts
import { MediaQuery } from 'svelte/reactivity';

export const isWide = new MediaQuery('(min-width: 60rem)', false);
```

Read it as `isWide.current`. The second argument is the SSR fallback.

## Verify

Run `npm run check`. Treat Svelte a11y warnings as defects to fix, not to ignore.

---
name: svelte-motion
description: Implement motion in Svelte 5 with CSS, svelte/transition, svelte/animate, Spring and Tween - enter/exit, list reorder, icon swaps, staggered text, reduced motion, and translating Framer Motion or motion/react code. Use when animating anything in a .svelte file.
---

# Motion in Svelte

Decide whether and how much to animate with `animate` and `emil-design-eng`; this skill is how to build it in Svelte. Prefer, in order: CSS transition, `svelte/transition`, `Spring`/`Tween`, a library. Do not add a motion dependency for what Svelte ships.

## From motion/react

| motion/react | Svelte |
| --- | --- |
| `AnimatePresence` | `{#if}` / `{#key}` with `in:` / `out:` |
| `initial={false}` | nothing: intros are skipped on first mount by default |
| `layout` | `animate:flip` inside a keyed `{#each}` |
| `layoutId` | `crossfade` |
| `useSpring`, `useMotionValue` | `new Spring(value)` |
| `animate(value)` | `new Tween(value, { duration, easing })` |
| `useReducedMotion` | `prefersReducedMotion.current` |

## Reduced motion

`svelte/transition` and `animate:` do **not** respect the preference by themselves. Gate movement; a short opacity fade can stay.

```ts
// src/lib/motion.ts
import { prefersReducedMotion } from 'svelte/motion';

/** 0 when the user asked for less motion, so movement is skipped. */
export const move = (value: number): number => (prefersReducedMotion.current ? 0 : value);
```

## Enter, exit and reorder

```svelte
<!-- src/lib/components/TodoList.svelte -->
<script lang="ts">
	import { flip } from 'svelte/animate';
	import { cubicOut } from 'svelte/easing';
	import { fade, fly } from 'svelte/transition';
	import { move } from '#lib/motion.js';

	let todos = $state([
		{ id: 1, text: 'Design' },
		{ id: 2, text: 'Build' }
	]);
</script>

<button type="button" onclick={() => todos.reverse()}>Reverse</button>

<ul>
	{#each todos as todo (todo.id)}
		<li
			animate:flip={{ duration: move(200), easing: cubicOut }}
			in:fly={{ y: move(8), duration: 200, easing: cubicOut }}
			out:fade={{ duration: 150 }}
		>
			{todo.text}
			<button type="button" onclick={() => (todos = todos.filter((t) => t.id !== todo.id))}>
				Remove
			</button>
		</li>
	{/each}
</ul>
```

## Icon swap (CSS, interruptible)

Keep both icons mounted and cross-fade: scale 0.25 to 1, blur 4px to 0.

```svelte
<!-- src/lib/components/CopyButton.svelte -->
<script lang="ts">
	let { value }: { value: string } = $props();
	let copied = $state(false);

	async function copy() {
		await navigator.clipboard.writeText(value);
		copied = true;
		setTimeout(() => (copied = false), 1500);
	}
</script>

<button type="button" onclick={copy} aria-label={copied ? 'Copied' : 'Copy'}>
	<span class="stack" class:copied aria-hidden="true">
		<span class="idle">⧉</span>
		<span class="done">✓</span>
	</span>
</button>

<style>
	.stack {
		display: grid;
	}
	.stack span {
		grid-area: 1 / 1;
		transition:
			opacity 0.2s cubic-bezier(0.2, 0, 0, 1),
			scale 0.2s cubic-bezier(0.2, 0, 0, 1),
			filter 0.2s cubic-bezier(0.2, 0, 0, 1);
	}
	.done,
	.copied .idle {
		opacity: 0;
		scale: 0.25;
		filter: blur(4px);
	}
	.copied .done {
		opacity: 1;
		scale: 1;
		filter: blur(0);
	}
	@media (prefers-reduced-motion: reduce) {
		.stack span {
			transition-property: opacity;
		}
	}
</style>
```

## Spring

```svelte
<!-- src/lib/components/Magnet.svelte -->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Spring, prefersReducedMotion } from 'svelte/motion';

	let { children }: { children: Snippet } = $props();
	const offset = new Spring({ x: 0, y: 0 }, { stiffness: 0.15, damping: 0.8 });

	function track(event: PointerEvent & { currentTarget: HTMLElement }) {
		if (prefersReducedMotion.current) return;
		const box = event.currentTarget.getBoundingClientRect();
		offset.target = {
			x: (event.clientX - box.x - box.width / 2) * 0.2,
			y: (event.clientY - box.y - box.height / 2) * 0.2
		};
	}
</script>

<span
	role="presentation"
	onpointermove={track}
	onpointerleave={() => (offset.target = { x: 0, y: 0 })}
	style:display="inline-block"
	style:translate="{offset.current.x}px {offset.current.y}px"
>
	{@render children()}
</span>
```

## Word reveal

See `staggered-word-reveal` for the values. Server-rendered text stays visible without JavaScript.

```svelte
<!-- src/lib/components/WordReveal.svelte -->
<script lang="ts">
	import type { Attachment } from 'svelte/attachments';

	let { text }: { text: string } = $props();
	let state = $state<'static' | 'hidden' | 'visible'>('static');
	const words = $derived(text.split(/\s+/));

	const reveal: Attachment<HTMLElement> = (node) => {
		state = 'hidden';
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry?.isIntersecting) return;
				state = 'visible';
				observer.disconnect();
			},
			{ threshold: 0.2 }
		);
		observer.observe(node);
		return () => observer.disconnect();
	};
</script>

<p {@attach reveal} data-state={state} aria-label={text}>
	{#each words as word, i (i)}
		<span aria-hidden="true" style:--i={i}>{word}</span>{' '}
	{/each}
</p>

<style>
	span {
		display: inline-block;
	}
	[data-state='hidden'] span {
		opacity: 0;
		translate: 0 20px;
	}
	[data-state='visible'] span {
		transition:
			opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1),
			translate 0.8s cubic-bezier(0.16, 1, 0.3, 1);
		transition-delay: calc(var(--i) * 70ms);
	}
	@media (prefers-reduced-motion: reduce) {
		span {
			translate: none !important;
			transition-delay: 0ms !important;
		}
	}
</style>
```

An `aria-label` on a `<p>` is not announced by every screen reader. For a heading use the same pattern on an `<h1>`-`<h6>`.

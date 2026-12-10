---
name: beam-glow-states
description: Create loading, processing, selected, focus and pressed states in Svelte with a rotating border beam around cards, panels, inputs and buttons. Use when an interface needs a visible "working" or "active" edge treatment.
---

# Beam glow states (Svelte)

The `border-beam` npm package is React-only. This is a dependency-free Svelte component using a registered CSS angle and a masked conic gradient.

## Rules

- The beam is decoration. Always expose the state in text or ARIA too (`aria-busy`, a visible label).
- Animate only while something is happening. A permanent beam stops meaning anything.
- One beam in view at a time.
- With reduced motion, show a static tinted border.

```svelte
<!-- src/lib/components/Beam.svelte -->
<script lang="ts">
	import type { Snippet } from 'svelte';

	type BeamState = 'idle' | 'loading' | 'selected';

	let {
		state = 'idle',
		radius = 12,
		duration = 2.4,
		children
	}: { state?: BeamState; radius?: number; duration?: number; children: Snippet } = $props();
</script>

<div
	class="beam"
	data-state={state}
	aria-busy={state === 'loading'}
	style:--radius="{radius}px"
	style:--duration="{duration}s"
>
	{@render children()}
</div>

<style>
	@property --beam-angle {
		syntax: '<angle>';
		inherits: false;
		initial-value: 0deg;
	}
	.beam {
		position: relative;
		border-radius: var(--radius);
	}
	.beam::after {
		content: '';
		position: absolute;
		inset: 0;
		padding: 1px;
		border-radius: inherit;
		pointer-events: none;
		opacity: 0;
		transition: opacity 0.3s;
		background: conic-gradient(
			from var(--beam-angle),
			transparent 0 70%,
			var(--beam-color, #7c9cff) 85%,
			transparent
		);
		mask:
			linear-gradient(#000 0 0) content-box,
			linear-gradient(#000 0 0);
		mask-composite: exclude;
	}
	.beam[data-state='loading']::after {
		opacity: 1;
		animation: beam-spin var(--duration) linear infinite;
	}
	.beam[data-state='selected']::after {
		opacity: 1;
		background: var(--beam-color, #7c9cff);
	}
	@keyframes beam-spin {
		to {
			--beam-angle: 360deg;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.beam[data-state='loading']::after {
			animation: none;
			background: var(--beam-color, #7c9cff);
		}
	}
</style>
```

Usage: `<Beam state={saving ? 'loading' : 'idle'}>...</Beam>`.

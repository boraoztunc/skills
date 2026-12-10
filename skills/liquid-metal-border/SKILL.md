---
name: liquid-metal-border
description: Add an animated metallic border to buttons, icon containers, badges and cards in Svelte. Use when a design asks for chrome, silver, gold or liquid-metal edges.
---

# Liquid metal border (Svelte)

The `metal-fx` npm package is React-only. This Svelte component approximates the look with a rotating conic gradient. It is a CSS approximation, not a WebGL fluid simulation; say so if the brief demands true liquid distortion (see `shaders-cursor-ripples` for the shader route and its licensing note).

## Rules

- Use on one focal element, not a whole grid.
- Keep the face of the control solid so the label keeps its contrast.
- Keep the real `<button>` or link inside; the border is only a wrapper.

```svelte
<!-- src/lib/components/MetalBorder.svelte -->
<script lang="ts">
	import type { Snippet } from 'svelte';

	const palettes = {
		silver: '#6b6f76, #f4f6fa, #8a8f98, #ffffff, #5c6068, #d9dde4, #6b6f76',
		gold: '#7a5a1e, #fff1b8, #b8892f, #fffbe6, #6e4f17, #e7c66a, #7a5a1e'
	} as const;

	let {
		tone = 'silver',
		radius = 999,
		width = 2,
		children
	}: { tone?: keyof typeof palettes; radius?: number; width?: number; children: Snippet } = $props();
</script>

<span
	class="metal"
	style:--stops={palettes[tone]}
	style:--radius="{radius}px"
	style:--width="{width}px"
>
	{@render children()}
</span>

<style>
	@property --metal-angle {
		syntax: '<angle>';
		inherits: false;
		initial-value: 0deg;
	}
	.metal {
		display: inline-block;
		padding: var(--width);
		border-radius: var(--radius);
		background: conic-gradient(from var(--metal-angle), var(--stops));
		animation: turn 6s linear infinite;
	}
	.metal > :global(*) {
		border: 0;
		border-radius: calc(var(--radius) - var(--width));
	}
	@keyframes turn {
		to {
			--metal-angle: 360deg;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.metal {
			animation: none;
		}
	}
</style>
```

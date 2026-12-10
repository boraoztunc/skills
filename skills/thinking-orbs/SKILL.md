---
name: thinking-orbs
description: Add accessible animated AI loading and agent-status indicators in Svelte - thinking, working, searching and done states. Use when a chat, agent or AI feature needs a status orb or activity indicator.
---

# Thinking orbs (Svelte)

The `thinking-orbs` npm package is React-only. This is a dependency-free Svelte component.

## Rules

- Pair the orb with a text label. Color and motion alone do not communicate state.
- Map states to real events from your backend; never fake "searching" on a timer.
- Announce changes politely (`role="status"`), not on every animation frame.
- Stop moving when done and under reduced motion.

```svelte
<!-- src/lib/components/ThinkingOrb.svelte -->
<script lang="ts" module>
	export type OrbState = 'thinking' | 'working' | 'searching' | 'done';
</script>

<script lang="ts">
	let { state, size = 20 }: { state: OrbState; size?: number } = $props();

	const labels: Record<OrbState, string> = {
		thinking: 'Thinking',
		working: 'Working',
		searching: 'Searching',
		done: 'Done'
	};
</script>

<span class="status" role="status">
	<span class="orb" data-state={state} style:--size="{size}px" aria-hidden="true"></span>
	{labels[state]}
</span>

<style>
	.status {
		display: inline-flex;
		align-items: center;
		gap: 0.5em;
	}
	.orb {
		width: var(--size);
		aspect-ratio: 1;
		border-radius: 50%;
		background: radial-gradient(circle at 30% 30%, #fff, var(--orb-color, #7c6cff) 60%, #1b1440);
	}
	.orb[data-state='thinking'] {
		animation: breathe 1.8s ease-in-out infinite;
	}
	.orb[data-state='working'] {
		animation: spin 1.2s linear infinite;
	}
	.orb[data-state='searching'] {
		animation: sweep 1.4s ease-in-out infinite alternate;
	}
	.orb[data-state='done'] {
		--orb-color: #2fa36b;
	}
	@keyframes breathe {
		50% {
			scale: 0.8;
			opacity: 0.7;
		}
	}
	@keyframes spin {
		to {
			rotate: 360deg;
		}
	}
	@keyframes sweep {
		from {
			translate: -20% 0;
		}
		to {
			translate: 20% 0;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.orb {
			animation: none !important;
		}
	}
</style>
```

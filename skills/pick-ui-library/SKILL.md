---
name: pick-ui-library
description: Pick the library for a Svelte or SvelteKit frontend task from a curated list - primitives, forms, toasts, drawers, command menus, OTP, numbers, charts, virtualization, drag and drop, state, styling.
disable-model-invocation: true
---

# Picking The Right Library (Svelte 5)

A lookup skill. Match the task to the list below and recommend one library.

## How to use this

1. **Identify the task**, not the library the user named.
2. **Check `package.json` first.** If a listed library or a working alternative is installed, use it; do not churn dependencies unasked.
3. **Recommend one library** with one sentence on why, and wire it up if asked.
4. **Check the current version and its `svelte` peer range** (`npm view <name> version peerDependencies`) before installing.
5. If the task is not listed, say you are leaving the list.

## The list

| Task | Use |
| --- | --- |
| Accessible unstyled primitives (dialog, popover, menu, select, combobox) | [bits-ui](https://bits-ui.com) |
| Pre-styled copy-in components | [shadcn-svelte](https://shadcn-svelte.com) |
| Command menu (⌘K) | `Command` in bits-ui |
| One-time code input | `PinInput` in bits-ui |
| Drawers / bottom sheets | [vaul-svelte](https://github.com/huntabyte/vaul-svelte) (slow release cadence; a bits-ui `Dialog` is the fallback) |
| Toasts | [svelte-sonner](https://github.com/wobsoriano/svelte-sonner) (see `ask-sonner`) |
| Complex forms | [sveltekit-superforms](https://superforms.rocks) with [formsnap](https://formsnap.dev); plain actions for simple ones |
| Schema validation | [valibot](https://valibot.dev) or [zod](https://zod.dev) |
| Enter/exit, reorder, springs | built in (see `svelte-motion`) |
| Animated numbers | [@number-flow/svelte](https://number-flow.barvian.me/svelte) |
| Charts | [layerchart](https://layerchart.com) |
| Drag and drop | [svelte-dnd-action](https://github.com/isaacHagoel/svelte-dnd-action) |
| Virtualization | [virtua](https://github.com/inokawa/virtua) |
| Shared state | runes in `.svelte.ts` plus context (see `svelte-components`) |
| Conditional classes | built in: `class={[...]}` |
| Variant-driven classes | [tailwind-variants](https://www.tailwind-variants.org) |
| Dark mode without flash | [mode-watcher](https://mode-watcher.sveco.dev) |
| 3D | [@threlte/core](https://threlte.xyz) |
| Globes | [cobe](https://github.com/shuding/cobe) |
| OG images | [satori](https://github.com/vercel/satori) |
| Syntax highlighting | [shiki](https://shiki.style) |

## Common mismatches

- Toasts built by hand: use svelte-sonner.
- A `<div>` dropdown or dialog with manual focus handling: use bits-ui.
- A motion library added for a fade or slide: use `svelte/transition`.
- A global store module holding per-user data in SSR: use context.

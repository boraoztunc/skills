# product-studio

A Claude Code plugin for building products with **SvelteKit 3, Svelte 5 and TypeScript**: framework implementation skills, plus design, motion, copywriting, SEO and video skills.

## Install

```text
/plugin marketplace add BensonMwaura/product-studio
/plugin install product-studio@product-studio
```

From a local clone: `claude --plugin-dir /path/to/product-studio`.

Skills are namespaced: `/product-studio:sveltekit`, `/product-studio:impeccable`, and so on.

## SvelteKit and TypeScript

| Skill | What it does |
|-------|--------------|
| [sveltekit](skills/sveltekit/) | SvelteKit 3 routing, load, actions, endpoints, env, errors, and the changes from version 2 |
| [svelte-components](skills/svelte-components/) | Svelte 5 runes, typed props, snippets, shared state; React and Svelte 4 mappings |
| [svelte-motion](skills/svelte-motion/) | Transitions, FLIP, springs, icon swaps, word reveal, reduced motion |
| [sveltekit-performance](skills/sveltekit-performance/) | Waterfalls, streaming, prerendering, bundle size, reactivity cost |

`ask-sonner`, `pick-ui-library`, `beam-glow-states`, `thinking-orbs`, `liquid-metal-border` and `shaders-cursor-ripples` are rewritten for Svelte. Design and motion skills that still show React examples carry a note on how to translate them.

## Not loaded

[`legacy-react/`](legacy-react/) keeps the React, Next.js and React Native skills for reference.

## Checking changes

```bash
claude plugin validate --strict .
node scripts/verify-svelte-examples.mjs   # compiles every path-marked example in a new SvelteKit app
```

## Limits

- Impeccable's `pin` and `hooks` commands expect a project or user skill install and have not been adapted to plugin installs.
- `remotion-to-hyperframes` still takes React (Remotion) input by design.

## Available Skills

### Writing & Copy

| Skill | Command | What it does |
|-------|---------|-------------|
| [Ogilvy Copywriting](skills/ogilvy/) | `/ogilvy` | David Ogilvy's advertising principles — positioning, headlines, promises, brand voice. |
| [Copywriting](skills/copywriting/) | `/copywriting` | Write marketing copy that is clear, compelling, and drives action. |
| [Copy Editing](skills/copy-editing/) | `/copy-editing` | Systematically improve existing copy through focused editing passes. |
| [Stop Slop](skills/stop-slop/) | `/stop-slop` | Remove AI writing patterns from prose. |

### Design & Frontend

| Skill | Command | What it does |
|-------|---------|-------------|
| [Frontend Design](skills/frontend-design/) | `/frontend-design` | Create distinctive, production-grade frontend interfaces. |
| [Web Design Guidelines](skills/web-design-guidelines/) | `/web-design-guidelines` | Review UI code for Web Interface Guidelines compliance. |
| [Impeccable](skills/impeccable/) | `/impeccable` | v4.9.1 design suite — shape, critique, audit, polish, animate, colorize, harden, live, plus native iOS/Android guidance and a DESIGN.md system. Ships a checksum-pinned engine binary (downloaded once to `~/.impeccable/`) and four subagents in `impeccable/agents/` (symlink into `~/.claude/agents/`). Its edit/stop hooks are opt-in: `/impeccable hooks on`. Vendored from [pbakaus/impeccable](https://github.com/pbakaus/impeccable) under Apache-2.0 (see [`impeccable/NOTICE.md`](skills/impeccable/NOTICE.md)). |

### Motion & Design Engineering (Emil Kowalski)

Vendored from [emilkowalski/skills](https://github.com/emilkowalski/skills)
([aiforui.dev/skills](https://aiforui.dev/skills)), MIT. One coherent suite:
each skill names its siblings in its description, so they route by job
(build / review / audit / add / subtract) rather than competing. Four are
user-invoked only. See [`NOTICE-emilkowalski.md`](NOTICE-emilkowalski.md).

| Skill | Command | What it does |
|-------|---------|-------------|
| [Emil Design Eng](skills/emil-design-eng/) | `/emil-design-eng` | The core philosophy: press/hover states, popover origin, tooltip timing, transitions vs keyframes. Fallback when no narrower skill fits. |
| [Apple Design](skills/apple-design/) | `/apple-design` | Apple's fluid, physical motion and interface design, from WWDC talks, translated for the web. |
| [Animate](skills/animate/) | `/animate` | Build one web animation, deciding in order: whether, purpose, tool, properties, curve, interruption, exit. |
| [Choreograph](skills/choreograph/) | `/choreograph` | Several elements moving together: stagger, lead/follow, what stays still. |
| [Gestures](skills/gestures/) | `/gestures` | Drag, swipe, sheets that track the finger 1:1, carry release velocity, stay interruptible. |
| [Animation Performance](skills/animation-performance/) | `/animation-performance` | Find why motion drops frames; composite-only properties, `will-change` only after measuring. |
| [Mobile Native](skills/mobile-native/) | `/mobile-native` | Web app on a phone: sticky hover, tap flash, `100vh`, input zoom, safe areas, overscroll. |
| [Break UI](skills/break-ui/) | `/break-ui` | Worst-case realistic data behind a Demo/Worst-case toggle; reports every break with its fix. |
| [Find Animation Opportunities](skills/find-animation-opportunities/) | `/find-animation-opportunities` | Read-only: where motion would help, and what must not animate. |
| [Improve Animations](skills/improve-animations/) | `/improve-animations` | Read-only codebase motion audit → prioritized, self-contained plans for other agents. |
| [Remove Animations](skills/remove-animations/) | `/remove-animations` | Subtract-only: removes motion that slows the interface. |
| [Animation Vocabulary](skills/animation-vocabulary/) | `/animation-vocabulary` | "What's it called when…" → the exact motion term. |
| [Ask Sonner](skills/ask-sonner/) | `/ask-sonner` | svelte-sonner toasts: setup, recipes and fixes. |
| [Review Animations](skills/review-animations/) | `/review-animations` | *User-invoked.* Strict approve/block motion review. |
| [Prototype](skills/prototype/) | `/prototype` | *User-invoked.* Several genuinely different variants behind a live picker. |
| [Pick UI Library](skills/pick-ui-library/) | `/pick-ui-library` | *User-invoked.* Curated library picks (checks `package.json` first). |
| [Learn Taste](skills/learn-taste/) | `/learn-taste` | *User-invoked.* End of session: turns design corrections into rules with their why (DESIGN.md, skill, or lint). |

### Interface Domain Rules (`better-*`)

Six domain skills with clean, explicitly-declared boundaries, plus two
orchestrators. Each domain owns its rules and hands off the rest — typography
defers contrast to colors, accessibility defers remediation to colors, UI
defers grouping to layout. Vendored from
[jakubkrehel/skills](https://github.com/jakubkrehel/skills) (see
[`NOTICE-jakubkrehel.md`](NOTICE-jakubkrehel.md)).

Use these for **rules with exact values**. Use `impeccable`, `apple-design`,
and `emil-design-eng` for **taste and philosophy** — they answer different
questions and are meant to coexist.

| Skill | Command | What it does |
|-------|---------|-------------|
| [Better UI](skills/better-ui/) | `/better-ui` | Concentric radius math, shadow-as-border tokens, image outlines, icon cross-fades, theme-switch smear fix, press-scale values. Supersedes the old `make-interfaces-feel-better`. |
| [Better Typography](skills/better-typography/) | `/better-typography` | Role-based type scale, properties over raw OpenType tags, measure, `text-wrap`, `text-box-trim`, the two iOS 16px input-zoom fixes. |
| [Better Colors](skills/better-colors/) | `/better-colors` | APCA `Lc` thresholds with WCAG kept for conformance, ramp correctness, token grammar, `oklab` gradient interpolation. Reports rather than repaints. |
| [Better Accessibility](skills/better-accessibility/) | `/better-accessibility` | WCAG 2.2 target sizes *with the spacing exception*, `:focus-visible` order, the `0.01ms` reduced-motion switch, live-region decision list. Calibrated against false positives. |
| [Better Layout](skills/better-layout/) | `/better-layout` | The 2× grouping rule, control clearance, container queries over media queries, logical properties, safe areas, full-bleed grid. |
| [Better Writing](skills/better-writing/) | `/better-writing` | Tone by stakes, confirmation buttons that repeat the consequence, never concatenating around variables, error rewrites. |
| [Better Interface](skills/better-interface/) | `/better-interface` | Orchestrator — routes a screen or flow to every domain above, consolidates one ranked verdict with a severity scale and finding cap. |
| [Interface Review](skills/interface-review/) | `/interface-review` | Change-scoped review (uncommitted, branch, or PR). Reads the `-` side of hunks for regressions, expands blast radius, never mutates the tree. User-invoked only. |

### Visual Style & Web Design Craft

Audited subset of [MengTo/Skills](https://github.com/MengTo/Skills) `agent-skills/web-design/` (MIT), plus two skills written for this repo. Upstream ships 77 draft skills; 23 survived audit. Corrections and rejection rationale in [`NOTICE-mengto.md`](NOTICE-mengto.md).

| Skill | Command | What it does |
|-------|---------|-------------|
| [Visual Style Presets](skills/visual-style-presets/) | `/visual-style-presets` | Nine complete style directions (dark glass, dark technical, warm paper, editorial grid, archival book, wireframe…) — surface ladder, accent rule, signature motif. Replaces 19 upstream palette dumps. |
| [Tailwind v4](skills/tailwind-v4/) | `/tailwind-v4` | Tailwind v4 CSS-first config, `@theme` tokens, v3→v4 migration diffs, dynamic class safety. |
| [Beautiful Shadows](skills/beautiful-shadows/) | `/beautiful-shadows` | Three exact layered elevation shadows. Copy-paste, no guessing. |
| [Skeuomorphic UI](skills/skeuomorphic-ui/) | `/skeuomorphic-ui` | Tactile raised/pressed surfaces — gradient borders, stacked inset shadows, embossed text. |
| [Glass Dark UI](skills/glass-dark-ui/) | `/glass-dark-ui` | Dark glassmorphism with readable contrast and masked gradient borders. |
| [Container Lines](skills/container-lines/) | `/container-lines` | Vertical container guides + corner squares aligned to the real content container. |
| [Framed Grid Layout](skills/framed-grid-layout/) | `/framed-grid-layout` | L-bracket corner frames via layered gradients — no extra markup. |
| [Corner Diagonals](skills/corner-diagonals/) | `/corner-diagonals` | Chamfered corners with correct `clip-path` math and inherited inner clipping. |
| [CSS Border Gradient](skills/css-border-gradient/) | `/css-border-gradient` | Gradient borders via double-background and masked pseudo-element. |
| [Progressive Blur](skills/progressive-blur/) | `/progressive-blur` | Layered backdrop-blur gradient ladder with WebKit fallbacks. |
| [Mesh Gradient Dark Blue](skills/mesh-gradient-dark-blue-clean/) | `/mesh-gradient-dark-blue-clean` | Procedural dark-navy mesh atmosphere with a full system recipe. |
| [Liquid Metal Border](skills/liquid-metal-border/) | `/liquid-metal-border` | Animated metallic borders, as a Svelte component. |
| [Beam Glow States](skills/beam-glow-states/) | `/beam-glow-states` | Border-beam loading and selected states, as a Svelte component. |
| [Reveal Hover Effect](skills/reveal-hover-effect/) | `/reveal-hover-effect` | Cursor-masked reveal — correct dual masks, settle-then-stop rAF, cold-load handling. |
| [Staggered Word Reveal](skills/staggered-word-reveal/) | `/staggered-word-reveal` | Dependency-free word-split reveal with `aria-label` and reduced-motion. |
| [WebGL Laser](skills/webgl-laser/) | `/webgl-laser` | Raw-WebGL volumetric laser beam — thin core, wide halo, FBM fog. |
| [Thinking Orbs](skills/thinking-orbs/) | `/thinking-orbs` | AI thinking-state orbs, as a Svelte component. |
| [Shaders Cursor Ripples](skills/shaders-cursor-ripples/) | `/shaders-cursor-ripples` | Cursor ripple shader over imagery. ⚠️ Paid, non-OSS dependency. |

### Image Generation

| Skill | Command | What it does |
|-------|---------|-------------|
| [Minimal Zine Poster](skills/minimal-zine-poster/) | `/minimal-zine-poster` | Compile a theme into a quiet Japanese/Korean zine poster — aged paper, huge negative space, one high-chroma anchor — and generate the image. Needs `GEMINI_API_KEY`. Adapted from [LiamGvchi/gc-minimal-zine-poster](https://github.com/LiamGvchi/gc-minimal-zine-poster) under MIT (see [`NOTICE-liamgvchi.md`](NOTICE-liamgvchi.md)). |

### Page Types & Product IA

| Skill | Command | What it does |
|-------|---------|-------------|
| [Landing Page](skills/landing-page/) | `/landing-page` | Single-intent landing page IA, layout archetypes, headline formulas, indexing rules. |
| [Pricing Page](skills/pricing-page/) | `/pricing-page` | Value-metric-first pricing IA, plan ceilings, feature grouping, mobile rules. |
| [Product Proof SaaS](skills/product-proof-saas/) | `/product-proof-saas` | Honest AI-product demos — real state models, no faked generation speed. |
| [Operational Enterprise AI](skills/operational-enterprise-ai/) | `/operational-enterprise-ai` | Enterprise-buyer IA — permissions, approval, audit, rollback as a data model. |
| [Documentary Brutalist Agency](skills/documentary-brutalist-agency/) | `/documentary-brutalist-agency` | Editorial agency site — capped parallax, DOM-order rules, real a11y constraints. |
| [Editorial Portfolio Chapters](skills/editorial-portfolio-chapters/) | `/editorial-portfolio-chapters` | Chaptered portfolio with exact grid, easing, and stagger values. |
| [Service Booking Flow](skills/service-booking-flow/) | `/service-booking-flow` | Appointment booking resilience — slot confirmation, stale slots, payment failure, focus return. |

### SEO & Marketing

| Skill | Command | What it does |
|-------|---------|-------------|
| [SEO Audit](skills/seo-audit/) | `/seo-audit` | Identify SEO issues and provide actionable recommendations. |
| [Schema Markup](skills/schema-markup/) | `/schema-markup` | Implement schema.org markup for rich search results. |
| [Programmatic SEO](skills/programmatic-seo/) | `/programmatic-seo` | Build SEO-optimized pages at scale using templates and data. |
| [Content Strategy](skills/content-strategy/) | `/content-strategy` | Plan content that drives traffic, builds authority, and generates leads. |
| [Competitor Alternatives](skills/competitor-alternatives/) | `/competitor-alternatives` | Create competitor comparison pages for SEO and sales enablement. |
| [Page CRO](skills/page-cro/) | `/page-cro` | Analyze marketing pages and improve conversion rates. |
| [Analytics Tracking](skills/analytics-tracking/) | `/analytics-tracking` | Set up tracking that provides actionable insights. |

### Video — HyperFrames

Skills for [HyperFrames](https://github.com/heygen-com/hyperframes) by HeyGen — write HTML, render video. Vendored from `heygen-com/hyperframes` under Apache-2.0 (see [`LICENSE-hyperframes`](LICENSE-hyperframes)).

| Skill | Command | What it does |
|-------|---------|-------------|
| [HyperFrames](skills/hyperframes/) | `/hyperframes` | Author HTML video compositions, timelines, captions, voiceovers, transitions. |
| [HyperFrames CLI](skills/hyperframes-cli/) | `/hyperframes-cli` | Dev loop: init, lint, inspect, preview, render, doctor. |
| [HyperFrames Media](skills/hyperframes-media/) | `/hyperframes-media` | Asset preprocessing — TTS, transcription, background removal. |
| [HyperFrames Registry](skills/hyperframes-registry/) | `/hyperframes-registry` | Install registry blocks and components into compositions. |
| [Website to HyperFrames](skills/website-to-hyperframes/) | `/website-to-hyperframes` | Capture a website and turn it into a video composition. |
| [Remotion to HyperFrames](skills/remotion-to-hyperframes/) | `/remotion-to-hyperframes` | Port an existing Remotion project to HyperFrames. |
| [Contribute Catalog](skills/contribute-catalog/) | `/contribute-catalog` | Author and submit a new HyperFrames registry block or component. |
| [GSAP](skills/gsap/) | `/gsap` | GSAP timelines, easing, stagger inside HyperFrames. |
| [Anime.js](skills/animejs/) | `/animejs` | Anime.js adapter patterns for HyperFrames. |
| [WAAPI](skills/waapi/) | `/waapi` | Web Animations API adapter patterns for HyperFrames. |
| [CSS Animations](skills/css-animations/) | `/css-animations` | Seek-deterministic CSS keyframes for HyperFrames. |
| [Lottie](skills/lottie/) | `/lottie` | Lottie and dotLottie inside HyperFrames. |
| [Three.js](skills/three/) | `/three` | Three.js / WebGL canvas layers driven by `hf-seek`. |
| [TypeGPU](skills/typegpu/) | `/typegpu` | TypeGPU and raw WebGPU shader effects for HyperFrames. |
| [Tailwind](skills/tailwind/) | `/tailwind` | Tailwind v4 browser-runtime patterns for HyperFrames. |

### Performance & Architecture

Vendored from [brotzky/performance-skills](https://github.com/brotzky/performance-skills) via [performance.dev/skills](https://performance.dev/skills).

| Skill | Command | What it does |
|-------|---------|-------------|
| [Linear Local-First Architecture](skills/linear-local-first-architecture/) | `/linear-local-first-architecture` | Make web apps feel instant — local-first sync, optimistic updates, eliminating spinners and perceived latency. |

### Code Review & Engineering

| Skill | Command | What it does |
|-------|---------|-------------|
| [Adversarial Review](skills/adversarial-review/) | `/adversarial-review` | Review a diff like a skeptic — assume it's broken, try to break it, and only report findings that survive an independent refutation pass. Scales from one inline pass to a multi-agent fan-out (one skeptic per domain → adversarial verify → synthesis). |
| [Sharpen](skills/sharpen/) | `/sharpen` | *User-invoked.* Make a task deeper, not bigger: what a top professional would add, the rawest source material, the exact methods, and an outside check that proves the result — then a rewritten prompt that asks for that. Vendored from [cursor/plugins `pstack`](https://github.com/cursor/plugins/tree/main/pstack) under MIT (see [`sharpen/LICENSE`](skills/sharpen/LICENSE)). |

## License

MIT

#!/usr/bin/env node
// Compiles the skills' code examples in a fresh SvelteKit app.
// A fenced svelte/ts block is included when its first line is a path comment,
// e.g. `<!-- src/lib/components/Card.svelte -->` or `// src/env.ts`.
// Usage: node scripts/verify-svelte-examples.mjs [existing-or-new-app-dir]
import { execSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const skills = join(dirname(fileURLToPath(import.meta.url)), '..', 'skills');
const app = resolve(process.argv[2] ?? join(mkdtempSync(join(tmpdir(), 'verify-')), 'site'));
const run = (cmd, cwd = app) => execSync(cmd, { cwd, stdio: 'inherit' });

const files = new Map();
for (const skill of readdirSync(skills)) {
	const doc = join(skills, skill, 'SKILL.md');
	if (!existsSync(doc)) continue;
	for (const [, body] of readFileSync(doc, 'utf8').matchAll(/^```(?:svelte|ts)\n([\s\S]*?)^```$/gm)) {
		const path = body.match(/^(?:<!--|\/\/) (src\/\S+)/)?.[1];
		if (!path) continue;
		if (path.includes('..')) throw new Error(`unsafe path in ${skill}: ${path}`);
		if (files.has(path)) throw new Error(`duplicate example path ${path} (${skill})`);
		files.set(path, body);
	}
}

if (!existsSync(join(app, 'package.json'))) {
	mkdirSync(dirname(app), { recursive: true });
	run(`npx -y sv@latest create "${app}" --template minimal --types ts --no-add-ons --install npm --no-download-check`, dirname(app));
}
run('npm install svelte-sonner shaders');

for (const [path, body] of files) {
	mkdirSync(dirname(join(app, path)), { recursive: true });
	writeFileSync(join(app, path), body);
}
console.log(`\nWrote ${files.size} examples into ${app}\n`);
run('npx svelte-kit sync');
run('npx svelte-check --tsconfig ./tsconfig.json --fail-on-warnings');
run('npm run build');

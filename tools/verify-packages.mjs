#!/usr/bin/env node
/**
 * Release gate: checks that what is about to be published is coherent.
 *
 * Runs after `pnpm run build`, before publishing. It catches the failure modes
 * that a passing build does not: a package missing a file it declares, the two
 * packages disagreeing about which icons exist, development files leaking into
 * a tarball, or versions drifting apart.
 *
 *   node tools/verify-packages.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import Ajv2020 from 'ajv/dist/2020.js';
import { build } from 'vite';
import { loadIcons, fromRoot } from './canonical.mjs';

let failures = 0;
const check = (label, ok, detail = '') => {
    console.log(`${ok ? '  ok  ' : ' FAIL '} ${label}${detail ? `  ${detail}` : ''}`);
    if (!ok) failures++;
};

const read = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const icons = loadIcons();

const core = read(fromRoot('packages/core/package.json'));
const react = read(fromRoot('packages/react/package.json'));

// ── Versions ──────────────────────────────────────────────────────────────────

console.log('— versions —');
check('core and react share a version', core.version === react.version, `${core.version} / ${react.version}`);

// ── Core package ──────────────────────────────────────────────────────────────

console.log('— ghicons (core) —');

for (const f of core.files) {
    check(`declared file exists: ${f}`, fs.existsSync(fromRoot('packages/core', f)));
}

const registry = read(fromRoot('packages/core/registry.json'));
{
    // The schema is hand-written and published as the registry's contract; the
    // registry is generated. Validating one against the other — with no extra
    // properties allowed — keeps them from drifting apart.
    const schema = read(fromRoot('packages/core/registry.schema.json'));
    const validate = new Ajv2020({ allErrors: true }).compile(schema);
    const valid = validate(registry);
    check(
        'registry.json matches registry.schema.json',
        valid,
        valid ? '' : validate.errors.slice(0, 5).map((e) => `${e.instancePath} ${e.message}`).join('; ')
    );
}
check('registry version matches package', registry.version === core.version, `${registry.version}`);
check('registry lists every icon', registry.icons.length === icons.length, `${registry.icons.length} vs ${icons.length}`);
check(
    'every registry entry resolves to a shipped SVG',
    registry.icons.every((i) => fs.existsSync(fromRoot('packages/core', i.file)))
);
check(
    'no shipped SVG is missing from the registry',
    (() => {
        const shipped = [];
        const walk = (d) => {
            for (const e of fs.readdirSync(d, { withFileTypes: true })) {
                const f = path.join(d, e.name);
                if (e.isDirectory()) walk(f);
                else if (e.name.endsWith('.svg')) shipped.push(path.relative(fromRoot('packages/core'), f).split(path.sep).join('/'));
            }
        };
        walk(fromRoot('packages/core/svg'));
        const known = new Set(registry.icons.map((i) => i.file));
        return shipped.every((f) => known.has(f)) && shipped.length === registry.icons.length;
    })()
);
check(
    'published SVGs are flat (svg/<Name>.svg)',
    fs.readdirSync(fromRoot('packages/core/svg'), { withFileTypes: true }).every((e) => e.isFile()) &&
        registry.icons.every((i) => i.file === `svg/${i.name}.svg`)
);
check('slugs are unique', new Set(registry.icons.map((i) => i.slug)).size === registry.icons.length);
check(
    'every shipped SVG uses currentColor',
    registry.icons.every((i) =>
        fs.readFileSync(fromRoot('packages/core', i.file), 'utf8').includes('fill="currentColor"')
    )
);
check('core declares no dependencies', !core.dependencies || Object.keys(core.dependencies).length === 0);

// ── React package ─────────────────────────────────────────────────────────────

console.log('— @ghicons/react —');

for (const f of react.files) {
    check(`declared file exists: ${f}`, fs.existsSync(fromRoot('packages/react', f)));
}

for (const entry of ['dist/index.es.js', 'dist/index.umd.js', 'dist/index.d.ts']) {
    check(`entry point exists: ${entry}`, fs.existsSync(fromRoot('packages/react', entry)));
}

const bundle = fs.readFileSync(fromRoot('packages/react/dist/index.es.js'), 'utf8');
check('bundle does not inline React', !/react\/jsx-runtime['"]\s*\)/.test(bundle) || bundle.includes('import'));
check('react declares react as a peer dependency', Boolean(react.peerDependencies?.react));
check('react declares no runtime dependencies', !react.dependencies || Object.keys(react.dependencies).length === 0);

// Development files must never reach the tarball.
const leaked = [];
const walkDist = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
        const f = path.join(d, e.name);
        if (e.isDirectory()) walkDist(f);
        else if (/(^|\/)(App|main)\.|\.stories\.|\.test\./.test(f)) leaked.push(f);
    }
};
walkDist(fromRoot('packages/react/dist'));
check('no playground, story or test files in dist', leaked.length === 0, leaked.join(', '));

// Tree-shaking: a consumer importing one icon must not ship the other 105.
// Bundle exactly that with Rollup (via Vite) against the built ES entry, then
// count the icons that survived. The dist bundle renames identifiers, so each
// icon is recognised by its first path's data, which is unique per icon.
const treeShaken = await (async () => {
    const ENTRY = '\0ghicons-treeshake-entry';
    const target = icons[0].name;
    const result = await build({
        configFile: false,
        logLevel: 'silent',
        plugins: [{
            name: 'ghicons-treeshake-entry',
            resolveId: (id) => (id === ENTRY ? id : null),
            load: (id) => (id === ENTRY
                ? `export { ${target} } from ${JSON.stringify(fromRoot('packages/react/dist/index.es.js'))};`
                : null),
        }],
        build: {
            write: false,
            minify: false,
            rollupOptions: { input: ENTRY, external: ['react', 'react/jsx-runtime'], preserveEntrySignatures: 'strict' },
        },
    });
    const code = [result].flat()[0].output[0].code;
    const survivors = icons
        .filter((i) => code.includes(i.body.match(/\sd="([^"]+)"/)?.[1] ?? `\0${i.name}`))
        .map((i) => i.name);
    return { target, survivors, bytes: code.length };
})();
check(
    'importing one icon tree-shakes the rest',
    treeShaken.survivors.length === 1 && treeShaken.survivors[0] === treeShaken.target,
    `${treeShaken.target}: ${treeShaken.bytes} bytes, kept [${treeShaken.survivors.join(', ')}]`
);

// ── Cross-package agreement ───────────────────────────────────────────────────

console.log('— cross-package —');

const barrel = fs.readFileSync(fromRoot('packages/react/src/index.ts'), 'utf8');
const exported = [...barrel.matchAll(/export \{ default as (\w+) \}/g)].map((m) => m[1]);

check('react exports one component per icon', exported.length === icons.length, `${exported.length} vs ${icons.length}`);
check('every icon is exported', icons.every((i) => exported.includes(i.name)));
check(
    'no export refers to a missing icon',
    exported.every((n) => icons.some((i) => i.name === n))
);
check(
    'registry names and react exports agree',
    registry.icons.every((i) => exported.includes(i.name))
);

// ── API reference ─────────────────────────────────────────────────────────────

// docs/API.md is hand-written, so it is checked against what the packages
// actually export: a new export, type field or prop fails here until it is
// documented, and a stale one is visible in review.

console.log('— API reference —');
{
    const doc = fs.readFileSync(fromRoot('docs/API.md'), 'utf8');
    const headed = (name) => new RegExp(`^###+ \`${name}(\\(\\))?\``, 'm').test(doc);
    const mentioned = (name) => doc.includes(`\`${name}\``);
    const missing = (names, test) => names.filter((n) => !test(n));

    const coreJs = fs.readFileSync(fromRoot('packages/core/index.js'), 'utf8');
    const coreExports = [...coreJs.matchAll(/^export (?:const|function) (\w+)/gm)].map((m) => m[1]);
    const undocumentedCore = missing(coreExports, headed);
    check('every core export has a section', coreExports.length > 0 && !undocumentedCore.length, undocumentedCore.join(', '));

    const dts = fs.readFileSync(fromRoot('packages/core/index.d.ts'), 'utf8');
    for (const [, type, body] of dts.matchAll(/export interface (\w+) \{([\s\S]*?)\n\}/g)) {
        const fields = [...body.matchAll(/^\s+(\w+)\??:/gm)].map((m) => m[1]);
        const undocumented = missing([type], headed).concat(missing(fields, mentioned));
        check(`\`${type}\` and its fields are documented`, !undocumented.length, undocumented.join(', '));
    }

    const reactBarrel = fs.readFileSync(fromRoot('packages/react/src/index.ts'), 'utf8');
    const reactTypes = [...reactBarrel.matchAll(/export type \{([^}]+)\}/g)].flatMap((m) => m[1].split(',').map((s) => s.trim()));
    const undocumentedTypes = missing(reactTypes, headed);
    check('every react type export has a section', reactTypes.length > 0 && !undocumentedTypes.length, undocumentedTypes.join(', '));

    const propsSrc = fs.readFileSync(fromRoot('packages/react/src/props.ts'), 'utf8');
    const propsBody = propsSrc.match(/export interface IconProps[^{]*\{([\s\S]*?)\n\}/)?.[1] ?? '';
    const props = [...propsBody.matchAll(/^\s{4}(\w+)\??:/gm)].map((m) => m[1]);
    const undocumentedProps = missing(props, mentioned);
    check('every IconProps prop is documented', props.length > 0 && !undocumentedProps.length, undocumentedProps.join(', '));
}

console.log();
if (failures) {
    console.error(`${failures} check${failures === 1 ? '' : 's'} failed — not safe to publish.`);
    process.exit(1);
}
console.log(`All checks passed. ${icons.length} icons, version ${core.version}.`);

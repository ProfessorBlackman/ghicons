/**
 * Every icon in the collection renders as a valid React component.
 *
 * Generates the components into a throwaway directory inside the React package
 * (so `react` resolves), alongside copies of its hand-written base files, and
 * renders each export. It does not depend on `pnpm run generate` having
 * run, so it works in CI's test step, before the build.
 */

import fs from 'node:fs';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { loadIcons, fromRoot } from '../canonical.mjs';
import { renderReact, writeReact } from './react.mjs';

const PKG = fromRoot('packages/react');
const SRC = path.join(PKG, 'src');
const icons = loadIcons();
const sources = renderReact(icons);

let tmp;
let exported;

beforeAll(async () => {
    tmp = fs.mkdtempSync(path.join(PKG, '.tmp-icons-'));
    for (const f of ['props.ts', 'SvgIcon.tsx', 'createIcon.ts']) fs.copyFileSync(path.join(SRC, f), path.join(tmp, f));
    writeReact(icons, tmp);
    exported = await import(/* @vite-ignore */ path.join(tmp, 'index.ts'));
}, 60_000);

afterAll(() => {
    if (tmp) fs.rmSync(tmp, { recursive: true, force: true });
});

describe('generated icons', () => {
    it('exports exactly one component per icon', () => {
        expect(Object.keys(exported).sort()).toEqual(icons.map((i) => i.name).sort());
    });

    it.each(icons.map((i) => [i.name, i]))('%s renders without warnings', (name, icon) => {
        const error = vi.spyOn(console, 'error').mockImplementation(() => {});
        try {
            const html = renderToStaticMarkup(React.createElement(exported[name]));
            expect(html.startsWith('<svg')).toBe(true);
            expect(html).toContain(`viewBox="${icon.viewBox}"`);
            expect(html).toContain('aria-hidden="true"');
            expect(html).toMatch(/<(path|circle|rect|ellipse|polygon|polyline|line|g)\b/);
            expect(error).not.toHaveBeenCalled();
        } finally {
            error.mockRestore();
        }
    });

    // React warns about an invalid DOM property only once per process, so the
    // render test above catches the first offender only. This names them all.
    it.each(icons.map((i) => [i.name, i]))('%s uses JSX attribute names', (name, icon) => {
        const source = sources[`icons/${name}.tsx`];
        expect(source.match(/\s(?!data-|aria-)[a-z]+(?:-[a-z]+)+=/g)).toBeNull();
    });

    it('gives every icon a displayName matching its export', () => {
        for (const [name, component] of Object.entries(exported)) expect(component.displayName).toBe(name);
    });

    it('accepts a title on a generated icon', () => {
        const html = renderToStaticMarkup(React.createElement(exported.GyeNyame, { title: 'Gye Nyame' }));
        expect(html).toContain('role="img"');
        expect(html).toContain('>Gye Nyame</title>');
    });
});

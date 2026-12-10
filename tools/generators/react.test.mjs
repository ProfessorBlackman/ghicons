/**
 * Pipeline invariants for the React generator: one component per icon, a
 * barrel rebuilt from scratch, and output that depends only on its input.
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { renderReact, toJsxAttributes, writeReact } from './react.mjs';

const icon = (name, category = 'adinkra', body = '<path d="M0 0h24v24H0z"/>') => ({
    name,
    category,
    viewBox: '0 0 24 24',
    body,
    source: `svg/${category}/${name}.svg`,
    file: `svg/${name}.svg`,
});

const exportsOf = (barrel) => [...barrel.matchAll(/export \{ default as (\w+) \}/g)].map((m) => m[1]);

describe('renderReact', () => {
    it('writes one component per icon and a barrel', () => {
        const files = renderReact([icon('GyeNyame'), icon('GhanaCedi', 'national')]);
        expect(Object.keys(files).sort()).toEqual([
            'icons/GhanaCedi.tsx',
            'icons/GyeNyame.tsx',
            'index.ts',
        ]);
        expect(exportsOf(files['index.ts'])).toEqual(['GyeNyame', 'GhanaCedi']);
    });

    it('is deterministic', () => {
        const icons = [icon('GyeNyame'), icon('Sankofa')];
        expect(renderReact(icons)).toEqual(renderReact(structuredClone(icons)));
    });

    it('builds the barrel only from the current icons', () => {
        const before = renderReact([icon('Sankofa1'), icon('GyeNyame')]);
        const after = renderReact([icon('SankofaHeart'), icon('GyeNyame')]);
        expect(exportsOf(before['index.ts'])).toContain('Sankofa1');
        expect(exportsOf(after['index.ts'])).toEqual(['SankofaHeart', 'GyeNyame']);
    });

    it('writes components flat, whatever their category', () => {
        const files = renderReact([icon('BlackStar', 'national')]);
        expect(files['icons/BlackStar.tsx']).toContain("from '../props'");
        expect(files['icons/BlackStar.tsx']).toContain("from '../SvgIcon'");
        expect(files['index.ts']).toContain("export { default as BlackStar } from './icons/BlackStar';");
    });

    it('passes the icon viewBox and body to SvgIcon', () => {
        const source = renderReact([{ ...icon('Wide'), viewBox: '0 0 48 24' }])['icons/Wide.tsx'];
        expect(source).toContain('<SvgIcon ref={ref} viewBox="0 0 48 24" {...props}><path d="M0 0h24v24H0z"/></SvgIcon>');
        expect(source).toContain('export default Wide;');
    });

    it('forwards the ref and sets displayName', () => {
        const source = renderReact([icon('GyeNyame')])['icons/GyeNyame.tsx'];
        // The annotation is what lets bundlers drop unused icons.
        expect(source).toContain("const GyeNyame = /* @__PURE__ */ createIcon('GyeNyame', function GyeNyame(");
    });
});

describe('toJsxAttributes', () => {
    it('camelCases hyphenated SVG attributes', () => {
        expect(toJsxAttributes('<path fill-rule="evenodd" stroke-width="2"/>'))
            .toBe('<path fillRule="evenodd" strokeWidth="2"/>');
    });

    it('leaves data- and aria- attributes hyphenated', () => {
        expect(toJsxAttributes('<g data-part="a" aria-hidden="true"/>'))
            .toBe('<g data-part="a" aria-hidden="true"/>');
    });
});

describe('writeReact', () => {
    let dir;
    afterEach(() => dir && fs.rmSync(dir, { recursive: true, force: true }));

    it('removes components for deleted or renamed icons', () => {
        dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ghicons-react-'));
        writeReact([icon('Sankofa1'), icon('GyeNyame')], dir);
        expect(fs.existsSync(path.join(dir, 'icons/Sankofa1.tsx'))).toBe(true);

        writeReact([icon('SankofaHeart'), icon('GyeNyame')], dir);
        expect(fs.readdirSync(path.join(dir, 'icons')).sort()).toEqual(['GyeNyame.tsx', 'SankofaHeart.tsx']);
        expect(fs.readFileSync(path.join(dir, 'index.ts'), 'utf8')).not.toContain('Sankofa1');
    });

    it('leaves hand-written files in place', () => {
        dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ghicons-react-'));
        fs.writeFileSync(path.join(dir, 'props.ts'), '// hand-written');
        writeReact([icon('GyeNyame')], dir);
        expect(fs.readFileSync(path.join(dir, 'props.ts'), 'utf8')).toBe('// hand-written');
    });
});

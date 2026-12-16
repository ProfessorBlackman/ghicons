/**
 * The authored-metadata contract.
 *
 * These rules decide what reaches the published registry, and a registry entry
 * is the one thing a consumer cannot correct for itself — so the checks are
 * worth pinning down rather than trusting to a careful reviewer.
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { AUTHORED_FIELDS, checkMetadata, iconFor, loadMetadata, sidecarFor } from './metadata.mjs';
import { loadIcons } from './canonical.mjs';

const errors = (data, icon) => checkMetadata(data, icon).filter((p) => p.level === 'error').map((p) => p.message);
const warnings = (data, icon) => checkMetadata(data, icon).filter((p) => p.level === 'warn').map((p) => p.message);

const WILLIS = { title: 'The Adinkra Dictionary', author: 'W. Bruce Willis', year: 1998 };
const WIKI = { publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Gye_Nyame' };

const SOURCED = {
    meaning: 'Except God',
    references: [WILLIS],
};

const SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">' +
    '<path d="M4 4h16v16H4z" fill="currentColor"/></svg>\n';

describe('checkMetadata', () => {
    it('accepts a fully authored sidecar', () => {
        expect(checkMetadata({
            meaning: 'Except God',
            note: 'The most widely reproduced of the Adinkra symbols.',
            keywords: ['god', 'supremacy', 'faith'],
            aliases: ['Except God'],
            references: [WILLIS],
        }, { name: 'GyeNyame' })).toEqual([]);
    });

    it('rejects a meaning with no source', () => {
        expect(errors({ meaning: 'Except God' })).toEqual([
            expect.stringContaining('must say where it came from'),
        ]);
    });

    it('rejects a note with no source', () => {
        expect(errors({ note: 'Regional variations exist.' })).toHaveLength(1);
    });

    it('allows keywords and aliases without references', () => {
        // Neither makes a claim about what a symbol means, so neither needs one.
        expect(errors({ keywords: ['god'], aliases: ['Gye Nyame'] })).toEqual([]);
    });

    it('warns when Wikipedia is the only source', () => {
        expect(warnings({ ...SOURCED, references: [WIKI] }))
            .toEqual([expect.stringContaining('primary or institutional source')]);
    });

    it('accepts Wikipedia alongside a stronger source without warning', () => {
        expect(warnings({
            ...SOURCED,
            references: [...SOURCED.references, WIKI],
        })).toEqual([]);
    });

    it('rejects a derived field, however well meant', () => {
        expect(errors({ ...SOURCED, slug: 'gye-nyame' })).toEqual([
            expect.stringContaining('derived from the collection'),
        ]);
    });

    it('rejects an unknown field rather than ignoring it', () => {
        // A silently dropped `meanings` is research that looks committed and is
        // nowhere in the registry.
        const messages = errors({ ...SOURCED, meanings: 'Except God' });
        expect(messages).toEqual([expect.stringContaining('unknown field `meanings`')]);
        expect(messages[0]).toContain(AUTHORED_FIELDS.join(', '));
    });

    it('requires keywords to be lowercase search terms', () => {
        expect(errors({ keywords: ['God'] })).toEqual([expect.stringContaining('must be lowercase')]);
        expect(errors({ keywords: ['fear of god?'] })).toHaveLength(1);
    });

    it('rejects repeated entries in a list', () => {
        expect(errors({ keywords: ['god', 'god'] })).toEqual([expect.stringContaining('repeats')]);
        // Case-insensitively, since the registry is what search reads.
        expect(errors({ aliases: ['Gye Nyame', 'gye nyame'] })).toEqual([expect.stringContaining('repeats')]);
    });

    describe('references', () => {
        const refErrors = (...references) => errors({ meaning: 'Except God', references });

        it('accepts a book and a web page', () => {
            expect(refErrors(WILLIS, { publisher: 'adinkrasymbols.org', url: 'https://www.adinkrasymbols.org/symbols/aya/' })).toEqual([]);
        });

        it('rejects a plain string, the pre-1.0 form', () => {
            expect(refErrors('Willis, W. Bruce. The Adinkra Dictionary (1998)')).toEqual([expect.stringContaining('must be an object')]);
        });

        it('needs a title or a url', () => {
            expect(refErrors({ author: 'W. Bruce Willis', year: 1998 })).toEqual([expect.stringContaining('needs a `title` or a `url`')]);
        });

        it('rejects unknown fields', () => {
            expect(refErrors({ ...WILLIS, isbn: '0-9661532-0-0' })).toEqual([expect.stringContaining('unknown field `isbn`')]);
        });

        it.each([1998.5, '1998', 99, 3000])('rejects the year %s', (year) => {
            expect(refErrors({ ...WILLIS, year })).toEqual([expect.stringContaining('four-digit year')]);
        });

        it.each(['adinkrasymbols.org/symbols/aya', 'ftp://example.com/a', 'https://example com'])('rejects the url %s', (url) => {
            expect(refErrors({ title: 'Aya', url })).toEqual([expect.stringContaining('not an http(s) URL')]);
        });

        it('rejects empty or padded text', () => {
            expect(refErrors({ title: ' ' })).toEqual([expect.stringContaining('non-empty string')]);
            expect(refErrors({ title: 'Aya ' })).toEqual([expect.stringContaining('whitespace')]);
        });

        it('rejects a repeated reference, case-insensitively', () => {
            expect(refErrors(WILLIS, { ...WILLIS, title: 'THE ADINKRA DICTIONARY' })).toEqual([expect.stringContaining('repeats')]);
        });

        it('allows a long subtitle', () => {
            expect(refErrors({ ...WILLIS, title: 'x'.repeat(200) })).toEqual([]);
            expect(refErrors({ ...WILLIS, title: 'x'.repeat(201) })).toEqual([expect.stringContaining('at most 200')]);
        });
    });

    it('rejects an empty list rather than treating it as absent', () => {
        expect(errors({ keywords: [] })).toEqual([expect.stringContaining('omit it instead')]);
    });

    it("rejects an alias that is the icon's own name", () => {
        expect(errors({ aliases: ['GyeNyame'] }, { name: 'GyeNyame' })).toEqual([
            expect.stringContaining("icon's own name"),
        ]);
    });

    it("rejects an alias that only respaces or recases the icon's own name", () => {
        expect(errors({ aliases: ['Gye Nyame'] }, { name: 'GyeNyame' })).toEqual([
            expect.stringContaining("icon's own name"),
        ]);
        expect(errors({ aliases: ['Gye W’ani'] }, { name: 'GyeWAni' })).toEqual([
            expect.stringContaining("icon's own name"),
        ]);
    });

    it('keeps a meaning to a single line', () => {
        expect(errors({ ...SOURCED, meaning: 'Except God\nand nobody else' })).toEqual([
            expect.stringContaining('single line'),
        ]);
    });

    it('rejects an empty sidecar', () => {
        expect(errors({})).toEqual([expect.stringContaining('delete it')]);
    });

    it('rejects a sidecar that is not an object', () => {
        expect(errors(['Except God'])).toEqual([expect.stringContaining('JSON object')]);
    });
});

describe('title', () => {
    it('accepts an override that changes only capitalisation', () => {
        expect(checkMetadata({ title: 'Gye Nyame' }, { name: 'GyeNyame' })).toEqual([]);
    });

    it('accepts any capitalisation, including all lower case', () => {
        expect(errors({ title: 'Black star' }, { name: 'BlackStar' })).toEqual([]);
    });

    it('rejects an override that changes the spelling', () => {
        expect(errors({ title: 'Gye Onyame' }, { name: 'GyeNyame' })).toEqual([expect.stringContaining('must spell `GyeNyame`')]);
    });

    it('flags an override identical to the derived title', () => {
        expect(warnings({ title: 'Gye nyame' }, { name: 'GyeNyame' })).toEqual([expect.stringContaining('derived anyway')]);
    });

    it.each([' Gye Nyame', 'Gye  Nyame', 'Gye\nNyame', '', 42])('rejects the malformed title %j', (title) => {
        expect(errors({ title }, { name: 'GyeNyame' })).toHaveLength(1);
    });
});

describe('file layout', () => {
    it('mirrors an icon path under metadata/', () => {
        expect(sidecarFor('svg/adinkra/GyeNyame.svg')).toBe(path.join('metadata', 'adinkra', 'GyeNyame.json'));
    });

    it('maps back to the icon it documents', () => {
        // What the validator reports an orphaned metadata file against.
        expect(iconFor('metadata/general/GhanaCedi.json')).toBe(path.join('svg', 'general', 'GhanaCedi.svg'));
    });
});

describe('the pipeline', () => {
    let root;
    let svgDir;
    let metaDir;
    let icon;

    beforeEach(() => {
        root = fs.mkdtempSync(path.join(os.tmpdir(), 'ghicons-meta-'));
        svgDir = path.join(root, 'svg');
        metaDir = path.join(root, 'metadata');
        icon = path.join(svgDir, 'adinkra', 'GyeNyame.svg');
        fs.mkdirSync(path.dirname(icon), { recursive: true });
        fs.mkdirSync(path.join(metaDir, 'adinkra'), { recursive: true });
        fs.writeFileSync(icon, SVG);
    });

    afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

    const write = (contents) =>
        fs.writeFileSync(
            sidecarFor(icon, { svgDir, metaDir }),
            typeof contents === 'string' ? contents : JSON.stringify(contents),
        );

    it('attaches authored metadata to the canonical icon', () => {
        write({ ...SOURCED, keywords: ['god'] });
        const [loaded] = loadIcons(svgDir, metaDir);
        expect(loaded.metadata).toEqual({ ...SOURCED, keywords: ['god'] });
    });

    it('leaves metadata empty when an icon has none', () => {
        expect(loadIcons(svgDir, metaDir)[0].metadata).toEqual({});
    });

    it('fails the build on invalid metadata rather than dropping the fields', () => {
        write({ meaning: 'Except God' });
        expect(() => loadIcons(svgDir, metaDir)).toThrow(/must say where it came from/);
    });

    it('fails the build on malformed JSON', () => {
        write('{ "meaning": ');
        expect(() => loadIcons(svgDir, metaDir)).toThrow(/invalid JSON/);
    });

    it('reads only the authored fields, never anything else in the file', () => {
        // Belt and braces: validation rejects unknown keys, and the loader would
        // still not carry one into the registry.
        write({ ...SOURCED, internalNote: 'do not ship' });
        const { data, problems } = loadMetadata(icon, { svgDir, metaDir });
        expect(problems.some((p) => p.level === 'error')).toBe(true);
        expect(data).toEqual({});
    });
});

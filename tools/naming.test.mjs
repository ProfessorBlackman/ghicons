/**
 * Naming rules: how a name becomes a slug and a title, and which names are
 * allowed. Names are frozen at 1.0, so these are worth pinning down.
 */

import { describe, expect, it } from 'vitest';
import { checkName, parseVariant, RESERVED_SUFFIXES, toSlug, toTitle } from './naming.mjs';

const names = (...n) => new Set(n);

describe('toSlug', () => {
    it.each([
        ['GyeNyame', 'gye-nyame'],
        ['UACNkanea', 'uac-nkanea'],
        ['Sankofa2', 'sankofa-2'],
        ['Aya', 'aya'],
    ])('%s → %s', (name, slug) => expect(toSlug(name)).toBe(slug));
});

describe('toTitle', () => {
    it.each([
        ['GyeNyame', 'Gye nyame'],
        ['AkomaNtoaso', 'Akoma ntoaso'],
        ['UACNkanea', 'UAC nkanea'],
        ['Sankofa2', 'Sankofa 2'],
        ['GhanaCedi', 'Ghana cedi'],
        ['Aya', 'Aya'],
    ])('%s → %s', (name, title) => expect(toTitle(name)).toBe(title));
});

describe('parseVariant', () => {
    it('splits a trailing number from the base', () => {
        expect(parseVariant('Sankofa2')).toEqual({ base: 'Sankofa', number: '2' });
        expect(parseVariant('Sankofa12')).toEqual({ base: 'Sankofa', number: '12' });
    });

    it('leaves an unnumbered name alone', () => {
        expect(parseVariant('GyeNyame')).toEqual({ base: 'GyeNyame', number: null });
    });
});

describe('checkName', () => {
    it('accepts a plain UpperCamelCase name', () => {
        expect(checkName('GyeNyame', names('GyeNyame'))).toEqual([]);
    });

    it('accepts a numbered variant when the first form exists', () => {
        expect(checkName('Sankofa2', names('Sankofa', 'Sankofa2'))).toEqual([]);
        expect(checkName('Sankofa3', names('Sankofa', 'Sankofa2', 'Sankofa3'))).toEqual([]);
    });

    it('rejects a gap in the numbering', () => {
        expect(checkName('Sankofa3', names('Sankofa', 'Sankofa3'))).toEqual([expect.stringContaining('skips a number')]);
    });

    it('rejects a numbered variant with no first form', () => {
        expect(checkName('Sankofa2', names('Sankofa2'))).toEqual([expect.stringContaining('there is no `Sankofa`')]);
    });

    it.each(['Sankofa1', 'Sankofa0', 'Sankofa02'])('rejects %s: variants start at 2, no leading zeros', (name) => {
        expect(checkName(name, names('Sankofa', name))).toEqual([expect.stringContaining('numbered from 2')]);
    });

    it.each(RESERVED_SUFFIXES)('rejects the reserved suffix %s', (suffix) => {
        expect(checkName(`GyeNyame${suffix}`, names('GyeNyame'))).toEqual([expect.stringContaining('reserved for style variants')]);
    });

    it('checks reserved suffixes on the base of a numbered variant', () => {
        expect(checkName('SankofaOutline2', names('SankofaOutline'))).toEqual([expect.stringContaining('reserved')]);
    });

    it('rejects an Icon suffix', () => {
        expect(checkName('GhanaCedisIcon', names())).toEqual([expect.stringContaining('`Icon` suffix')]);
    });

    it.each(['gyeNyame', 'Gye-Nyame', 'Gye_Nyame', '2Sankofa'])('rejects %s as not UpperCamelCase', (name) => {
        expect(checkName(name, names())).toEqual([expect.stringContaining('not UpperCamelCase')]);
    });
});

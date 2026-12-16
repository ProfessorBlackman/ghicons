/**
 * Invariants for the Storybook generator: a story per icon plus the gallery,
 * output that depends only on its input, and nothing stale left behind.
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { renderStories, writeStories } from './stories.mjs';
import { loadIcons, toTitle } from '../canonical.mjs';

const icon = (name, metadata = {}, category = 'adinkra', title = toTitle(name)) => ({
    name,
    title,
    category,
    viewBox: '0 0 24 24',
    body: '<path d="M0 0h24v24H0z"/>',
    source: `svg/${category}/${name}.svg`,
    file: `svg/${name}.svg`,
    metadata,
});

describe('renderStories', () => {
    it('writes one story per icon and a gallery', () => {
        expect(Object.keys(renderStories([icon('GyeNyame'), icon('Sankofa')])).sort()).toEqual([
            'Gallery.stories.tsx',
            'GyeNyame.stories.tsx',
            'Sankofa.stories.tsx',
        ]);
    });

    it('is deterministic', () => {
        const icons = [icon('GyeNyame', { meaning: 'Except God' }), icon('Sankofa')];
        expect(renderStories(icons)).toEqual(renderStories(structuredClone(icons)));
    });

    it('includes the accessibility stories', () => {
        const source = renderStories([icon('GyeNyame', {}, 'adinkra', 'Gye Nyame')])['GyeNyame.stories.tsx'];
        expect(source).toContain('export const Decorative: Story');
        expect(source).toContain(`export const WithTitle: Story = { args: { size: 48, title: "Gye Nyame" } };`);
        expect(source).toContain(`export const WithAriaLabel: Story = { args: { size: 48, 'aria-label': "Gye Nyame" } };`);
    });

    it('puts the meaning and aliases on the docs page, safely quoted', () => {
        const source = renderStories([icon('Odo', { meaning: 'Love "never" loses its way', aliases: ['Odo Nnyew Fie Kwan'] })])['Odo.stories.tsx'];
        expect(source).toContain(JSON.stringify('**Meaning:** Love "never" loses its way\n\n**Also known as:** Odo Nnyew Fie Kwan\n\nSource: `svg/adinkra/Odo.svg`'));
    });

    it('lists every icon in the gallery with its category and meaning', () => {
        const source = renderStories([icon('GyeNyame', { meaning: 'Except God' }), icon('BlackStar', {}, 'national')])['Gallery.stories.tsx'];
        expect(source).toContain('"name": "GyeNyame"');
        expect(source).toContain('"category": "national"');
        expect(source).toContain('"meaning": "Except God"');
    });

    it('refuses an icon that would overwrite the gallery', () => {
        expect(() => renderStories([icon('Gallery')])).toThrow(/Gallery/);
    });
});

describe('display names', () => {
    it('uses the sentence-case title in the gallery and the decorative story', () => {
        const files = renderStories([icon('AkomaNtoaso')]);
        expect(files['Gallery.stories.tsx']).toContain('"title": "Akoma ntoaso"');
        expect(files['AkomaNtoaso.stories.tsx']).toContain('<AkomaNtoaso {...args} /> Akoma ntoaso');
    });
});

describe('writeStories', () => {
    let dir;
    afterEach(() => dir && fs.rmSync(dir, { recursive: true, force: true }));

    it('removes stories for deleted or renamed icons', () => {
        dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ghicons-stories-'));
        writeStories([icon('Sankofa1')], dir);
        writeStories([icon('SankofaHeart')], dir);
        expect(fs.readdirSync(dir).sort()).toEqual(['Gallery.stories.tsx', 'SankofaHeart.stories.tsx']);
    });
});

describe('the real collection', () => {
    it('gets a story for every icon', () => {
        const icons = loadIcons();
        const files = renderStories(icons);
        expect(Object.keys(files)).toHaveLength(icons.length + 1);
        for (const i of icons) expect(files[`${i.name}.stories.tsx`]).toContain(`import { ${i.name} } from '../src';`);
    });
});

import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import SvgIcon from './SvgIcon';
import { trueSize } from './props';

const render = (el: React.ReactElement) => renderToStaticMarkup(el);
const path = <path d="M0 0h24v24H0z" />;

describe('SvgIcon accessibility', () => {
    it('is decorative by default', () => {
        const html = render(<SvgIcon>{path}</SvgIcon>);
        expect(html).toContain('aria-hidden="true"');
        expect(html).not.toContain('role="img"');
        expect(html).not.toContain('<title');
    });

    it('renders title as an accessible name', () => {
        const html = render(<SvgIcon title="Gye Nyame">{path}</SvgIcon>);
        const id = html.match(/<title id="([^"]+)">Gye Nyame<\/title>/)?.[1];
        expect(id).toBeTruthy();
        expect(html).toContain('role="img"');
        expect(html).toContain(`aria-labelledby="${id}"`);
        expect(html).not.toContain('aria-hidden');
    });

    it('places the title before the icon paths', () => {
        const html = render(<SvgIcon title="Sankofa">{path}</SvgIcon>);
        expect(html.indexOf('<title')).toBeLessThan(html.indexOf('<path'));
    });

    it('derives the title id from the svg id when given', () => {
        const html = render(<SvgIcon id="logo" title="Logo">{path}</SvgIcon>);
        expect(html).toContain('<title id="logo-title">');
        expect(html).toContain('aria-labelledby="logo-title"');
    });

    it('treats aria-label as meaningful', () => {
        const html = render(<SvgIcon aria-label="Gye Nyame">{path}</SvgIcon>);
        expect(html).toContain('role="img"');
        expect(html).toContain('aria-label="Gye Nyame"');
        expect(html).not.toContain('aria-hidden');
    });

    it('keeps a caller-supplied aria-labelledby over the title', () => {
        const html = render(<SvgIcon title="Fallback" aria-labelledby="external">{path}</SvgIcon>);
        expect(html).toContain('aria-labelledby="external"');
        expect(html).toContain('<title');
    });

    it('lets explicit props override the defaults', () => {
        const html = render(<SvgIcon aria-hidden={false} role="presentation">{path}</SvgIcon>);
        expect(html).toContain('aria-hidden="false"');
        expect(html).toContain('role="presentation"');
    });

    it('passes data-testid through', () => {
        const html = render(<SvgIcon data-testid="icon">{path}</SvgIcon>);
        expect(html).toContain('data-testid="icon"');
    });
});

describe('SvgIcon rendering', () => {
    it('applies size and viewBox', () => {
        const html = render(<SvgIcon size="2rem" viewBox="0 0 48 48">{path}</SvgIcon>);
        expect(html).toContain('width="2rem"');
        expect(html).toContain('height="2rem"');
        expect(html).toContain('viewBox="0 0 48 48"');
    });

    it('defaults to 24px, filled with currentColor, with no colour of its own', () => {
        const html = render(<SvgIcon>{path}</SvgIcon>);
        expect(html).toContain('width="24px"');
        expect(html).toContain('fill="currentColor"');
        expect(html).not.toContain('style=');
    });

    it('sets color as CSS color, keeping the fill on currentColor', () => {
        const html = render(<SvgIcon color="gold">{path}</SvgIcon>);
        expect(html).toContain('fill="currentColor"');
        expect(html).toContain('style="color:gold"');
    });

    it('merges color into style, with color winning', () => {
        const html = render(<SvgIcon color="gold" style={{ color: 'red', marginTop: 4 }}>{path}</SvgIcon>);
        expect(html).toContain('style="color:gold;margin-top:4px"');
    });

    it('leaves style alone without color', () => {
        const html = render(<SvgIcon style={{ color: 'red' }}>{path}</SvgIcon>);
        expect(html).toContain('style="color:red"');
    });

    it('lets an explicit fill win', () => {
        expect(render(<SvgIcon fill="red">{path}</SvgIcon>)).toContain('fill="red"');
    });
});

describe('trueSize', () => {
    it.each([
        [24, '24px'],
        [1.5, '1.5px'],
        ['24', '24px'],
        ['0', '0px'],
        ['.5', '.5px'],
        ['2rem', '2rem'],
        ['100%', '100%'],
        ['var(--icon-size)', 'var(--icon-size)'],
        ['calc(1em + 2px)', 'calc(1em + 2px)'],
        ['auto', 'auto'],
    ])('%j → %s', (size, css) => expect(trueSize(size)).toBe(css));
});

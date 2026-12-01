import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import SvgIcon from './SvgIcon';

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
    it('applies size, colour and viewBox', () => {
        const html = render(<SvgIcon size="2rem" color="gold" viewBox="0 0 48 48">{path}</SvgIcon>);
        expect(html).toContain('width="2rem"');
        expect(html).toContain('height="2rem"');
        expect(html).toContain('fill="gold"');
        expect(html).toContain('viewBox="0 0 48 48"');
    });

    it('defaults to 24px and currentColor', () => {
        const html = render(<SvgIcon>{path}</SvgIcon>);
        expect(html).toContain('width="24px"');
        expect(html).toContain('fill="currentColor"');
    });
});

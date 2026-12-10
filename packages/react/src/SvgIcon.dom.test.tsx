// @vitest-environment happy-dom
/**
 * Refs only attach in a real DOM, so this file runs under happy-dom; the
 * rest of the suite renders to static markup.
 */

import { afterEach, describe, expect, it } from 'vitest';
import * as React from 'react';
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import SvgIcon from './SvgIcon';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | undefined;
afterEach(() => {
    act(() => root?.unmount());
    root = undefined;
    document.body.innerHTML = '';
});

const mount = (el: React.ReactElement) => {
    const container = document.createElement('div');
    document.body.append(container);
    root = createRoot(container);
    act(() => root!.render(el));
    return container;
};

describe('SvgIcon refs', () => {
    it('forwards an object ref to the <svg>', () => {
        const ref = React.createRef<SVGSVGElement>();
        const container = mount(<SvgIcon ref={ref}><path d="M0 0h24v24H0z" /></SvgIcon>);
        expect(ref.current).toBe(container.querySelector('svg'));
        expect(ref.current?.tagName.toLowerCase()).toBe('svg');
    });

    it('forwards a callback ref', () => {
        let node: SVGSVGElement | null = null;
        mount(<SvgIcon ref={(n) => { node = n; }} />);
        expect(node).not.toBeNull();
    });

    it('colours the artwork through CSS color', () => {
        const svg = mount(<SvgIcon color="gold" />).querySelector('svg')!;
        expect(svg.getAttribute('fill')).toBe('currentColor');
        expect(svg.style.color).toBe('gold');
    });
});

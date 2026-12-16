import { describe, expect, it } from 'vitest';
import { pathBounds, svgBounds } from './bounds.mjs';

const svg = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">${body}</svg>`;
const close = (box, expected) => {
    for (const k of Object.keys(expected)) expect(box[k]).toBeCloseTo(expected[k], 2);
};

describe('pathBounds', () => {
    it('measures lines, including relative and implicit ones', () => {
        close(pathBounds('M2 3h10v5H2z'), { minX: 2, minY: 3, maxX: 12, maxY: 8 });
        close(pathBounds('m2 3 10 0 0 5z'), { minX: 2, minY: 3, maxX: 12, maxY: 8 });
    });

    it('follows a curve, not its control points', () => {
        // Control points reach y=0, but the curve itself peaks at y=6.
        close(pathBounds('M4 12C4 4 20 4 20 12'), { minX: 4, minY: 6, maxX: 20, maxY: 12 });
    });

    it('reflects the control point of smooth curves', () => {
        close(pathBounds('M2 12Q7 2 12 12T22 12'), { minX: 2, minY: 7, maxX: 22, maxY: 17 });
    });

    it('measures arcs from their centre, not their endpoints', () => {
        // A semicircle from (2,12) to (22,12) bulging up reaches y=2.
        close(pathBounds('M2 12A10 10 0 0 1 22 12'), { minX: 2, minY: 2, maxX: 22, maxY: 12 });
    });

    it('returns null for an empty path', () => {
        expect(pathBounds('')).toBeNull();
    });
});

describe('svgBounds', () => {
    it('measures shapes as well as paths', () => {
        close(svgBounds(svg('<circle cx="12" cy="12" r="10"/>')), { minX: 2, minY: 2, maxX: 22, maxY: 22 });
    });

    it('applies transforms', () => {
        close(svgBounds(svg('<g transform="translate(1 1)"><path d="M0 0h10v10H0z"/></g>')), { minX: 1, minY: 1, maxX: 11, maxY: 11 });
    });

    it('widens a stroked drawing by half the stroke', () => {
        const box = svgBounds(svg('<path d="M2 12h20" fill="none" stroke="currentColor" stroke-width="2"/>'));
        close(box, { minX: 1, maxX: 23 });
    });
});

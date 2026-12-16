/**
 * The area an icon's drawing actually covers, for the margin rule.
 *
 * Bézier control points can sit well outside a curve, so bounds taken from the
 * raw numbers in a path overstate it; this follows the curves themselves.
 * Shapes and transforms are first normalised to plain paths by SVGO.
 */

import { optimize } from 'svgo';

const NORMALISE = {
    multipass: true,
    plugins: [
        {
            name: 'preset-default',
            params: { overrides: { convertPathData: { floatPrecision: 6 } } },
        },
        // Circles and ellipses stay as shapes unless arcs are allowed.
        { name: 'convertShapeToPath', params: { convertArcs: true } },
    ],
};

/** Sample count per curve: exact to well under 0.01px at icon sizes. */
const STEPS = 64;

/**
 * Bounds of one path's `d`, as `{ minX, minY, maxX, maxY }`, or `null` when
 * it draws nothing.
 */
export function pathBounds(d) {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    const add = (x, y) => {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
    };
    const cubic = (p0, p1, p2, p3) => {
        for (let k = 1; k <= STEPS; k++) {
            const t = k / STEPS, u = 1 - t;
            const a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, e = t * t * t;
            add(a * p0[0] + b * p1[0] + c * p2[0] + e * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + e * p3[1]);
        }
    };

    const tokens = d.match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g) ?? [];
    let i = 0, cmd = '', x = 0, y = 0, sx = 0, sy = 0;
    let lastCubic = null, lastQuad = null;
    const num = () => parseFloat(tokens[i++]);

    while (i < tokens.length) {
        if (/[a-zA-Z]/.test(tokens[i])) cmd = tokens[i++];
        const rel = cmd === cmd.toLowerCase();
        const C = cmd.toUpperCase();
        const pt = (px, py) => (rel ? [px + x, py + y] : [px, py]);
        let nextCubic = null, nextQuad = null;

        if (C === 'M') {
            [x, y] = pt(num(), num());
            sx = x; sy = y;
            add(x, y);
            cmd = rel ? 'l' : 'L'; // further pairs are implicit lineto
        } else if (C === 'L') {
            [x, y] = pt(num(), num());
            add(x, y);
        } else if (C === 'H') {
            const v = num();
            x = rel ? x + v : v;
            add(x, y);
        } else if (C === 'V') {
            const v = num();
            y = rel ? y + v : v;
            add(x, y);
        } else if (C === 'C' || C === 'S') {
            const p1 = C === 'C' ? pt(num(), num()) : lastCubic ? [2 * x - lastCubic[0], 2 * y - lastCubic[1]] : [x, y];
            const p2 = pt(num(), num());
            const p = pt(num(), num());
            cubic([x, y], p1, p2, p);
            nextCubic = p2;
            [x, y] = p;
        } else if (C === 'Q' || C === 'T') {
            const q = C === 'Q' ? pt(num(), num()) : lastQuad ? [2 * x - lastQuad[0], 2 * y - lastQuad[1]] : [x, y];
            const p = pt(num(), num());
            cubic([x, y], [x + (2 / 3) * (q[0] - x), y + (2 / 3) * (q[1] - y)], [p[0] + (2 / 3) * (q[0] - p[0]), p[1] + (2 / 3) * (q[1] - p[1])], p);
            nextQuad = q;
            [x, y] = p;
        } else if (C === 'A') {
            const rx = num(), ry = num(), rot = num(), large = num(), sweep = num();
            const p = pt(num(), num());
            arc([x, y], rx, ry, rot, large, sweep, p, add);
            [x, y] = p;
        } else if (C === 'Z') {
            x = sx; y = sy;
        } else {
            i++; // unknown token: skip rather than loop forever
        }
        lastCubic = nextCubic;
        lastQuad = nextQuad;
    }

    return minX === Infinity ? null : { minX, minY, maxX, maxY };
}

/** Sample an elliptical arc (SVG endpoint parameterisation, spec F.6.5). */
function arc([x1, y1], rx, ry, rotDeg, large, sweep, [x2, y2], add) {
    rx = Math.abs(rx); ry = Math.abs(ry);
    if (!rx || !ry) return add(x2, y2);
    const phi = (rotDeg * Math.PI) / 180, cos = Math.cos(phi), sin = Math.sin(phi);
    const dx = (x1 - x2) / 2, dy = (y1 - y2) / 2;
    const x1p = cos * dx + sin * dy, y1p = -sin * dx + cos * dy;
    const lambda = (x1p * x1p) / (rx * rx) + (y1p * y1p) / (ry * ry);
    if (lambda > 1) { rx *= Math.sqrt(lambda); ry *= Math.sqrt(lambda); }
    const num = rx * rx * ry * ry - rx * rx * y1p * y1p - ry * ry * x1p * x1p;
    const den = rx * rx * y1p * y1p + ry * ry * x1p * x1p;
    const k = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, num / den));
    const cxp = (k * rx * y1p) / ry, cyp = (-k * ry * x1p) / rx;
    const cx = cos * cxp - sin * cyp + (x1 + x2) / 2, cy = sin * cxp + cos * cyp + (y1 + y2) / 2;
    const angle = (ux, uy, vx, vy) => Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
    const t1 = angle(1, 0, (x1p - cxp) / rx, (y1p - cyp) / ry);
    let dt = angle((x1p - cxp) / rx, (y1p - cyp) / ry, (-x1p - cxp) / rx, (-y1p - cyp) / ry);
    if (!sweep && dt > 0) dt -= 2 * Math.PI;
    if (sweep && dt < 0) dt += 2 * Math.PI;
    for (let s = 1; s <= STEPS; s++) {
        const t = t1 + (dt * s) / STEPS;
        add(cx + rx * Math.cos(t) * cos - ry * Math.sin(t) * sin, cy + rx * Math.cos(t) * sin + ry * Math.sin(t) * cos);
    }
}

/**
 * Bounds of everything an SVG draws, widened by half the stroke width where
 * it is stroked. Returns `null` when the drawing can't be measured (a
 * transform SVGO couldn't apply) or draws nothing.
 */
export function svgBounds(src) {
    const out = optimize(src, structuredClone(NORMALISE)).data;
    if (/\btransform\s*=/.test(out)) return null;

    let box = null;
    for (const m of out.matchAll(/\sd="([^"]+)"/g)) {
        const b = pathBounds(m[1]);
        if (!b) continue;
        box = box
            ? { minX: Math.min(box.minX, b.minX), minY: Math.min(box.minY, b.minY), maxX: Math.max(box.maxX, b.maxX), maxY: Math.max(box.maxY, b.maxY) }
            : b;
    }
    if (!box) return null;

    if (/\bstroke\s*=\s*"(?!none")/.test(out)) {
        const widths = [...out.matchAll(/\bstroke-width\s*=\s*"([\d.]+)"/g)].map((m) => parseFloat(m[1]));
        const half = Math.max(1, ...widths) / 2;
        box = { minX: box.minX - half, minY: box.minY - half, maxX: box.maxX + half, maxY: box.maxY + half };
    }
    return box;
}

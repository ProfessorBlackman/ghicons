import * as React from "react";

export interface IconProps extends Omit<React.SVGProps<SVGSVGElement>, 'ref'> {
    /**
     * Width and height. A number, or a string of digits, is pixels (`24`,
     * `"24"` → `24px`). Any other string is used as given, so every CSS length
     * works: `"1.5rem"`, `"100%"`, `"var(--icon-size)"`, `"calc(1em + 2px)"`.
     */
    size?: number | string;
    /**
     * Icon colour, as any CSS colour. Sets the svg's CSS `color`; the artwork
     * fills with `currentColor`, so it follows. Omit it to inherit the
     * surrounding text colour.
     */
    color?: string;
    className?: string;
    style?: React.CSSProperties;
    /**
     * Accessible name, rendered as a `<title>` inside the svg. Setting it (or
     * `aria-label`/`aria-labelledby`) marks the icon as meaningful; without
     * one the icon is treated as decorative and hidden from screen readers.
     */
    title?: string;
}

/** Every icon: a component that forwards its ref to the `<svg>`. */
export type IconComponent = React.ForwardRefExoticComponent<IconProps & React.RefAttributes<SVGSVGElement>>;

export interface IconMap {
    [key: string]: IconComponent;
}

/**
 * `size` → a CSS length. Numbers, and strings of digits, become pixels; any
 * other string passes through unchanged, so units, `var()` and `calc()` work.
 */
export const trueSize = (size: string | number): string => {
    if (typeof size === 'number') return `${size}px`;
    return /^\s*-?(\d+\.?\d*|\.\d+)\s*$/.test(size) ? `${size.trim()}px` : size;
};

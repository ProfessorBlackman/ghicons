import * as React from "react";
import { type IconComponent, type IconProps, trueSize } from './props';

interface SvgIconProps extends IconProps {
    children?: React.ReactNode;
}

/**
 * The `<svg>` every generated icon renders through, so sizing, colour and
 * accessibility behave identically across the collection. The ref is
 * forwarded to the `<svg>`.
 *
 * Colour: the artwork fills with `currentColor`, and `color` sets the svg's
 * CSS `color`. Without `color` the icon inherits the surrounding text colour,
 * and a stylesheet (`.icon { color: gold }`) can colour it too.
 *
 * Accessibility:
 * - With `title`, `aria-label` or `aria-labelledby`, the icon is meaningful:
 *   it gets `role="img"`, and `title` becomes a `<title>` the svg is labelled by.
 * - Without any of them, the icon is decorative and hidden from assistive
 *   technology with `aria-hidden="true"`.
 * Anything passed explicitly (`role`, `aria-hidden`, `fill`, …) wins over these defaults.
 */
const SvgIcon = React.forwardRef<SVGSVGElement, SvgIconProps>(function SvgIcon(
    { size = 24, color, style, viewBox = '0 0 24 24', title, children, ...props },
    ref
) {
    const generatedId = React.useId();
    const titleId = props.id ? `${props.id}-title` : `ghicons-title-${generatedId}`;

    const labelled = Boolean(title || props['aria-label'] || props['aria-labelledby']);

    const a11y: React.SVGProps<SVGSVGElement> = labelled
        ? { role: 'img', ...(title && !props['aria-labelledby'] ? { 'aria-labelledby': titleId } : {}) }
        : { 'aria-hidden': true };

    return (
        <svg
            ref={ref}
            xmlns="http://www.w3.org/2000/svg"
            width={trueSize(size)}
            height={trueSize(size)}
            fill="currentColor"
            viewBox={viewBox}
            style={color === undefined ? style : { ...style, color }}
            {...a11y}
            {...props}
        >
            {title ? <title id={titleId}>{title}</title> : null}
            {children}
        </svg>
    );
});

/**
 * Make an icon component: forwards its ref and sets `displayName`, so the
 * name survives minification in React DevTools and error messages.
 *
 * Generated icons call this as `/* @__PURE__ *\/ createIcon(…)`. Both steps
 * are side effects a bundler can't see through on its own (a call, and a
 * property assignment), and without the annotation importing one icon would
 * keep every icon in the bundle.
 */
export function createIcon(
    name: string,
    render: React.ForwardRefRenderFunction<SVGSVGElement, IconProps>
): IconComponent {
    const Icon = React.forwardRef(render);
    Icon.displayName = name;
    return Icon;
}

export default SvgIcon;

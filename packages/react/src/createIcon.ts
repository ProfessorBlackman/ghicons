import * as React from "react";
import type { IconComponent, IconProps } from './props';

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

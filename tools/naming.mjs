/**
 * How an icon's name becomes its other identifiers, and which names are allowed.
 *
 *   GyeNyame   component and file name   UpperCamelCase
 *   gye-nyame  slug                      kebab-case
 *   Gye nyame  title (display name)      sentence case
 *
 * Shape variants (different drawings of one symbol) are numbered from 2; the
 * first form keeps the plain name, so adding a form never renames an existing
 * icon: Sankofa, Sankofa2, Sankofa3. Style variants will use the reserved
 * suffixes below, so no base name may end in one.
 *
 * See docs/ICON-SPEC.md ("File naming").
 */

/** Reserved for future style variants (filled/outline/weight/duotone). */
export const RESERVED_SUFFIXES = ['Outline', 'Outlined', 'Filled', 'Solid', 'Duotone', 'Thin', 'Light', 'Regular', 'Bold'];

/** Split an UpperCamelCase name into words: `UACNkanea2` → `['UAC', 'Nkanea', '2']`. */
export function words(name) {
    return name
        .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
        .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
        .replace(/([A-Za-z])(\d)/g, '$1 $2')
        .split(' ');
}

/** `GyeNyame` → `gye-nyame`, `UACNkanea` → `uac-nkanea`, `Sankofa2` → `sankofa-2`. */
export function toSlug(name) {
    return words(name).join('-').toLowerCase();
}

/**
 * Sentence case: `GyeNyame` → `Gye nyame`, `Sankofa2` → `Sankofa 2`.
 * Acronyms stay upper case (`UACNkanea` → `UAC nkanea`). Proper nouns can't be
 * detected, so an icon's metadata may override the result with `title`.
 */
export function toTitle(name) {
    return words(name)
        .map((w, i) => (i === 0 || /^[A-Z]{2,}$/.test(w) ? w : w.toLowerCase()))
        .join(' ');
}

/**
 * `Sankofa2` → `{ base: 'Sankofa', number: '2' }`; a name with no trailing
 * number → `{ base: name, number: null }`. The number stays a string so a
 * leading zero survives for the naming check to reject.
 */
export function parseVariant(name) {
    const m = name.match(/^(.*?[A-Za-z])(\d+)$/);
    return m ? { base: m[1], number: m[2] } : { base: name, number: null };
}

/**
 * Problems with a name, given every name in the collection. Returns an array
 * of messages; empty when the name is valid.
 */
export function checkName(name, allNames) {
    const problems = [];

    if (!/^[A-Z][A-Za-z0-9]*$/.test(name)) {
        problems.push(`\`${name}\` is not UpperCamelCase (e.g. \`GyeNyame\`)`);
        return problems;
    }

    const { base, number } = parseVariant(name);

    if (number !== null) {
        if (!/^[2-9]\d*$/.test(number)) {
            problems.push(
                `\`${name}\`: shape variants are numbered from 2 without leading zeros — the first form keeps the plain name \`${base}\``
            );
        } else if (!allNames.has(base)) {
            problems.push(`\`${name}\` is numbered, but there is no \`${base}\` — the first form keeps the plain name`);
        } else if (Number(number) > 2 && !allNames.has(`${base}${Number(number) - 1}`)) {
            problems.push(`\`${name}\` skips a number — there is no \`${base}${Number(number) - 1}\``);
        }
    }

    for (const suffix of RESERVED_SUFFIXES) {
        if (base.endsWith(suffix) && base !== suffix) {
            problems.push(`\`${name}\` ends in \`${suffix}\`, a suffix reserved for style variants`);
        }
    }

    if (/Icon$/.test(base)) {
        problems.push(`\`${name}\` has a redundant \`Icon\` suffix — every entry is an icon`);
    }

    return problems;
}

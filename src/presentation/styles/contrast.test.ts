/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// WCAG contrast between two colours. The colours are read from the CSS files
// themselves (below), not re-typed here, so a change in the CSS that drops a
// pair below its threshold makes this test fail. jsdom has no layout to measure
// rendered contrast, so the stylesheet text is the source of truth.
const expand = (colour: string): string => {
    const keywords: Record<string, string> = { white: '#ffffff', black: '#000000' };
    const c = keywords[colour.toLowerCase()] ?? colour;
    const short = c.match(/^#([0-9a-fA-F]{3})$/);
    return short ? '#' + [...short[1]].map((ch) => ch + ch).join('') : c;
};

const luminance = (colour: string): number => {
    const hex = expand(colour);
    const [r, g, b] = [1, 3, 5].map((i) => {
        const c = parseInt(hex.slice(i, i + 2), 16) / 255;
        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a: string, b: string): number => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
};

// The colour of `prop` inside the first rule whose selector contains `selector`.
// Reads only that rule's block and matches the property name exactly, so e.g.
// "color" is never read from "background-color"; returns the hex or keyword.
const colour = (sheet: string, selector: string, prop: string): string => {
    const at = sheet.indexOf(selector);
    if (at === -1) throw new Error(`selector not found: ${selector}`);
    const open = sheet.indexOf('{', at);
    // Strip comments first: a colon inside one (e.g. "border: 1px") would
    // otherwise be mistaken for a property's colon.
    const block = sheet.slice(open + 1, sheet.indexOf('}', open)).replace(/\/\*[\s\S]*?\*\//g, '');
    for (const declaration of block.split(';')) {
        const colon = declaration.indexOf(':');
        if (colon === -1) continue;
        if (declaration.slice(0, colon).trim() !== prop) continue;
        const found = declaration.slice(colon + 1).match(/#[0-9a-fA-F]{3,6}|white|black/i);
        if (found) return found[0];
    }
    throw new Error(`no ${prop} colour for ${selector}`);
};

// Read the stylesheets from disk so the colours asserted below are the ones
// actually in the CSS — change a colour there and this test re-reads it.
// Resolved from the runner's working directory (the project root), since under
// jsdom import.meta.url has an http:// base that cannot be read from disk, and
// Vite's ?raw imports come back empty in the test environment.
const read = (file: string): string =>
    readFileSync(join(process.cwd(), 'src/presentation/styles', file), 'utf8');
const nav = read('nav.css');
const form = read('bookingform.css');
const reviews = read('testimonials.css');
const modal = read('contactmodal.css');

// [label, foreground, background, minimum ratio]
const pairs: [string, string, string, number][] = [
    [
        'nav link on the bar',
        colour(nav, '.nav-items a', 'color'),
        colour(nav, '.navbar', 'background-color'),
        4.5,
    ],
    [
        'nav link on hover green',
        colour(nav, '.nav-items a', 'color'),
        colour(nav, '.nav-items a:hover', 'background-color'),
        4.5,
    ],
    [
        'form error text on the card',
        colour(form, '.error-message', 'color'),
        colour(form, '.booking-form-section', 'background-color'),
        4.5,
    ],
    [
        'submit text on brand green',
        colour(form, "input[type='submit']", 'color'),
        colour(form, "input[type='submit']", 'background-color'),
        4.5,
    ],
    [
        'submit text on the yellow hover',
        colour(form, "input[type='submit']:hover", 'color'),
        colour(form, "input[type='submit']:hover", 'background-color'),
        4.5,
    ],
    [
        'close button text on its green',
        colour(modal, '.close-btn', 'color'),
        colour(modal, '.close-btn', 'background-color'),
        4.5,
    ],
    [
        'close button text on its hover green',
        colour(modal, '.close-btn', 'color'),
        colour(modal, '.close-btn:hover', 'background-color'),
        4.5,
    ],
    [
        'field border on the card',
        colour(form, '.booking-form input', 'border'),
        colour(form, '.booking-form-section', 'background-color'),
        3,
    ],
    [
        'field border on the white field',
        colour(form, '.booking-form input', 'border'),
        colour(form, "input[type='date']", 'background-color'),
        3,
    ],
    [
        'rating star on the white card',
        colour(reviews, '.star', 'color'),
        colour(reviews, '.testimonial {', 'background-color'),
        3,
    ],
    [
        'rating star on the section',
        colour(reviews, '.star', 'color'),
        colour(reviews, '.testimonials-section', 'background-color'),
        3,
    ],
];

describe('colour contrast (read from the CSS)', () => {
    it.each(pairs)('%s reaches WCAG AA', (_label, fg, bg, min) => {
        expect(contrast(fg, bg)).toBeGreaterThanOrEqual(min);
    });
});

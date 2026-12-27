// WCAG contrast ratio between two hex colours. Mirrors the check in the React
// Native capstone (constants/colors.test.ts): jsdom has no layout to measure
// rendered contrast, so the colours set in src/styles/ are asserted directly.
const luminance = (hex: string): number => {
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

// Each foreground colour on the background it is drawn on. Keep in step with
// the matching rule in the CSS file named alongside it.
const pairs: [string, string, string][] = [
    ['form error text on the form card', '#c0392b', '#f9f9f9'], // bookingform.css
    ['submit button text on brand green', '#ffffff', '#495e57'], // bookingform.css
    ['submit button text on hover yellow', '#333333', '#f4ce14'], // bookingform.css
    ['close button text on brand green', '#ffffff', '#495e57'], // contactmodal.css
    ['close button text on hover green', '#ffffff', '#3a4a44'], // contactmodal.css
    ['nav link text on the bar', '#ffffff', '#333333'], // nav.css
    ['nav link text on hover green', '#ffffff', '#3d7a4e'], // nav.css
];

describe('colour contrast', () => {
    it.each(pairs)('%s reaches WCAG AA (4.5:1)', (_label, text, background) => {
        expect(contrast(text, background)).toBeGreaterThanOrEqual(4.5);
    });
});

// Non-text contrast (WCAG 2.1 AA, 1.4.11): input and select borders must reach
// 3:1 against both the field's own background and the form card they sit on.
// Keep in step with the border colour in bookingform.css.
const borderPairs: [string, string, string][] = [
    ['field border on the form card', '#767676', '#f9f9f9'], // bookingform.css
    ['field border on the white field', '#767676', '#ffffff'], // bookingform.css
];

describe('non-text contrast (borders)', () => {
    it.each(borderPairs)('%s reaches WCAG AA (3:1)', (_label, border, background) => {
        expect(contrast(border, background)).toBeGreaterThanOrEqual(3);
    });
});

// Non-text contrast (WCAG 2.1 AA, 1.4.11): the rating stars carry the score
// visually, so they must reach 3:1 against the white card they sit on and the
// section behind it. Keep in step with the star colour in testimonials.css.
const iconPairs: [string, string, string][] = [
    ['rating star on the white card', '#a67c00', '#ffffff'], // testimonials.css
    ['rating star on the section', '#a67c00', '#edefee'], // testimonials.css
];

describe('non-text contrast (rating stars)', () => {
    it.each(iconPairs)('%s reaches WCAG AA (3:1)', (_label, star, background) => {
        expect(contrast(star, background)).toBeGreaterThanOrEqual(3);
    });
});

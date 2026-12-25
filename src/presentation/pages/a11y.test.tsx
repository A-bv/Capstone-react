import { createRef } from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import axe from 'axe-core';
import { HomePageScreen } from './HomePageScreen';
import { BookingPage } from './BookingPage';
import ConfirmedBooking from './ConfirmedBooking';

// Run only the WCAG 2.0/2.1 A and AA rules. Best-practice rules (such as
// "all content must be in a landmark") fire on an isolated page fragment and
// would be noise here, where each page is rendered without the app's Nav and
// Footer. Colour contrast needs real layout, which jsdom does not provide, so
// that rule is disabled here and checked separately.
const wcagViolations = async (container: HTMLElement) => {
    const results = await axe.run(container, {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
        rules: { 'color-contrast': { enabled: false } },
    });
    return results.violations.map((v) => `${v.id}: ${v.help}`);
};

describe('accessibility: the pages have no WCAG A/AA violations', () => {
    test('home page', async () => {
        const { container } = render(
            <MemoryRouter>
                <HomePageScreen aboutUsRef={createRef<HTMLDivElement>()} />
            </MemoryRouter>,
        );
        expect(await wcagViolations(container)).toEqual([]);
    });

    test('booking page', async () => {
        const { container } = render(
            <MemoryRouter>
                <BookingPage />
            </MemoryRouter>,
        );
        expect(await wcagViolations(container)).toEqual([]);
    });

    test('confirmation page', async () => {
        const { container } = render(
            <MemoryRouter initialEntries={[{ pathname: '/confirmed', state: { booked: true } }]}>
                <ConfirmedBooking />
            </MemoryRouter>,
        );
        expect(await wcagViolations(container)).toEqual([]);
    });
});

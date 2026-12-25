import { initializeTimes, updateTimes, type TimesAction } from './bookingReducer';
import { fetchAPI } from '../data/api';

// Reset to the real clock after any test that pins it with fake timers.
afterEach(() => {
    vi.useRealTimers();
});

describe('Booking times reducer', () => {
    test('initializeTimes returns a non-empty list of available times', () => {
        // Pin the clock to the morning so today's evening slots are all upcoming.
        vi.useFakeTimers();
        vi.setSystemTime(new Date(2026, 11, 24, 9, 0));
        const times = initializeTimes();
        expect(Array.isArray(times)).toBe(true);
        expect(times.length).toBeGreaterThan(0);
    });

    test('updateTimes returns available times for the selected date', () => {
        const result = updateTimes([], { type: 'UPDATE_TIMES', date: '2024-12-25' });
        expect(Array.isArray(result)).toBe(true);
        expect(result.length).toBeGreaterThan(0);
    });

    test('updateTimes returns the current state for an unknown action', () => {
        const state = ['17:00', '18:00'];
        // Deliberately out-of-contract action to exercise the default branch.
        const unknownAction = { type: 'UNKNOWN' } as unknown as TimesAction;
        expect(updateTimes(state, unknownAction)).toBe(state);
    });
});

describe('updateTimes parses the date in local time (#2)', () => {
    // Chicago is behind UTC, where parsing the date string as UTC lands on the
    // previous calendar day. Pin the zone so the bug is reproducible anywhere.
    beforeAll(() => {
        vi.stubEnv('TZ', 'America/Chicago');
    });
    afterAll(() => {
        vi.unstubAllEnvs();
    });

    test('offers the picked calendar day, not the UTC-shifted day', () => {
        const result = updateTimes([], { type: 'UPDATE_TIMES', date: '2026-07-04' });
        // Times must be seeded on the local day (July 4), not the UTC instant
        // (July 3 in Chicago). These differ before the fix.
        expect(result).toEqual(fetchAPI(new Date(2026, 6, 4)));
    });
});

describe('upcomingTimes drops past slots for today (#3)', () => {
    test("today's slots at or before now are not offered", () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date(2026, 11, 24, 20, 15)); // 20:15 today
        const minutesNow = 20 * 60 + 15;
        const upcoming = fetchAPI(new Date(2026, 11, 24)).filter((time) => {
            const [hours, minutes] = time.split(':').map(Number);
            return hours * 60 + minutes > minutesNow;
        });

        expect(updateTimes([], { type: 'UPDATE_TIMES', date: '2026-12-24' })).toEqual(upcoming);
    });

    test('a future date keeps every slot', () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date(2026, 11, 24, 20, 15));

        expect(updateTimes([], { type: 'UPDATE_TIMES', date: '2027-01-15' })).toEqual(
            fetchAPI(new Date(2027, 0, 15)),
        );
    });
});

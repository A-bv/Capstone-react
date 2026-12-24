import { fetchAPI } from '../api';

export type TimesAction = { type: 'UPDATE_TIMES'; date: string };

// Parse a YYYY-MM-DD string as a local calendar date (local midnight).
// new Date('YYYY-MM-DD') parses as UTC, which lands on the previous day west
// of UTC (e.g. Chicago), so fetchAPI would seed on the wrong day's times.
const parseLocalDate = (iso: string): Date => {
    const [year, month, day] = iso.split('-').map(Number);
    return new Date(year, month - 1, day);
};

// Available times for today, used as the reducer's initial state.
export const initializeTimes = (): string[] => fetchAPI(new Date());

// Recompute available times whenever the selected date changes.
export const updateTimes = (state: string[], action: TimesAction): string[] => {
    switch (action.type) {
        case 'UPDATE_TIMES':
            return fetchAPI(parseLocalDate(action.date));
        default:
            return state;
    }
};

import { fetchAPI } from '../data/api';

export type TimesAction = { type: 'UPDATE_TIMES'; times: string[] };

// Parse a YYYY-MM-DD string as a local calendar date (local midnight).
// new Date('YYYY-MM-DD') parses as UTC, which lands on the previous day west
// of UTC (e.g. Chicago), so fetchAPI would seed on the wrong day's times.
const parseLocalDate = (iso: string): Date => {
    const [year, month, day] = iso.split('-').map(Number);
    return new Date(year, month - 1, day);
};

const isToday = (date: Date): boolean => {
    const now = new Date();
    return (
        date.getFullYear() === now.getFullYear() &&
        date.getMonth() === now.getMonth() &&
        date.getDate() === now.getDate()
    );
};

// When the chosen date is today, drop times that have already passed; future
// dates keep every slot.
const upcomingTimes = (times: string[], date: Date): string[] => {
    if (!isToday(date)) return times;
    const now = new Date();
    const minutesNow = now.getHours() * 60 + now.getMinutes();
    return times.filter((time) => {
        const [hours, minutes] = time.split(':').map(Number);
        return hours * 60 + minutes > minutesNow;
    });
};

// Available times for a chosen date (YYYY-MM-DD): the API's slots for that day,
// minus any already past when the date is today. This reads the API and the
// clock, so it lives outside the reducer — the booking page calls it and
// dispatches the result, keeping the reducer a plain, pure function.
export const availableTimesFor = (iso: string): string[] => {
    const date = parseLocalDate(iso);
    return upcomingTimes(fetchAPI(date), date);
};

// Today's available times, used as the reducer's initial state.
export const initializeTimes = (): string[] => {
    const today = new Date();
    return upcomingTimes(fetchAPI(today), today);
};

// Pure reducer: it just stores the times the page computed and passed in.
export const updateTimes = (state: string[], action: TimesAction): string[] => {
    switch (action.type) {
        case 'UPDATE_TIMES':
            return action.times;
        default:
            return state;
    }
};

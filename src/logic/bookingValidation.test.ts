import { validateField, todayISO } from './bookingValidation';

describe('validateField', () => {
    test('accepts real names across scripts and rejects a single character', () => {
        for (const name of ['John Smith', 'José', "O'Brien", 'Anne-Marie', 'St. John', 'प्रिया']) {
            expect(validateField('name', name)).toBe('');
        }
        expect(validateField('name', 'J')).not.toBe('');
    });

    test('accepts a well-formed email and rejects trailing text', () => {
        expect(validateField('email', 'jane@example.com')).toBe('');
        expect(validateField('email', 'jane@example.com junk')).not.toBe('');
    });

    test('requires a date and rejects one in the past', () => {
        expect(validateField('date', '')).toMatch(/required/i);
        expect(validateField('date', '2000-01-01')).toMatch(/past/i);
        expect(validateField('date', '2099-12-25')).toBe('');
    });

    test('needs a chosen time', () => {
        expect(validateField('time', '')).toMatch(/choose a time/i);
        expect(validateField('time', '18:00')).toBe('');
    });

    test('accepts only a whole number of guests from 1 to 10', () => {
        expect(validateField('guests', '1')).toBe('');
        expect(validateField('guests', '10')).toBe('');
        expect(validateField('guests', '0')).not.toBe('');
        expect(validateField('guests', '11')).not.toBe('');
        expect(validateField('guests', '2.5')).not.toBe('');
    });
});

describe('todayISO', () => {
    test('formats the local date as YYYY-MM-DD', () => {
        expect(todayISO()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    });
});

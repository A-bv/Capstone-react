// Validation rules for the booking form, kept in the Logic layer (where the
// diagram places the rules) so they can be checked without rendering the form.

// Local calendar date as YYYY-MM-DD, used to block reservations in the past.
// Built from local date parts (not toISOString) so it is not shifted by the
// timezone offset near midnight.
export const todayISO = (): string => {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${now.getFullYear()}-${month}-${day}`;
};

// Validate a single booking field; returns the error message, or '' when valid.
export const validateField = (name: string, value: string | number): string => {
    switch (name) {
        case 'name': {
            // Letters of any script, plus combining marks (accents and Indic
            // vowel signs), spaces, apostrophes, hyphens and periods. Starts
            // with a letter and is at least two characters, but may end in a
            // mark or period, so "John Smith", "José" (even when the accent is
            // a separate character), "O'Brien", "Anne-Marie", "St. John",
            // "John Smith Jr." and "प्रिया" are all accepted.
            const namePattern = /^\p{L}[\p{L}\p{M}.'\u2019 -]*[\p{L}\p{M}.]$/u;
            return namePattern.test(String(value).trim())
                ? ''
                : 'Enter your name using letters, for example Jane Doe.';
        }
        case 'email':
            // Anchored so trailing text ("a@b.c junk") is rejected; trimmed
            // to match how the name is validated and how both are submitted.
            return /^\S+@\S+\.\S+$/.test(String(value).trim())
                ? ''
                : 'Enter an email like name@example.com.';
        case 'date': {
            const date = String(value);
            if (date === '') return 'Date is required.';
            if (date < todayISO()) return 'Date cannot be in the past.';
            return '';
        }
        case 'time':
            return value ? '' : 'Please choose a time.';
        case 'guests': {
            const guests = Number(value);
            return !Number.isInteger(guests) || guests < 1 || guests > 10
                ? 'Number of guests must be a whole number between 1 and 10.'
                : '';
        }
        default:
            return '';
    }
};

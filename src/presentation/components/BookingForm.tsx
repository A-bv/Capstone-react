import { useState, type ChangeEvent, type Dispatch, type FocusEvent, type FormEvent } from 'react';
import '../styles/bookingform.css';
import type { BookingFormData } from '../../data/api';
import { availableTimesFor, type TimesAction } from '../../logic/bookingReducer';

// Local calendar date as YYYY-MM-DD, used to block reservations in the past.
// Built from local date parts (not toISOString) so it is not shifted by the
// timezone offset near midnight.
const todayISO = () => {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${now.getFullYear()}-${month}-${day}`;
};

interface InputFieldProps {
    label: string;
    id: string;
    name: string;
    type: string;
    value: string | number;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
    onBlur?: (e: FocusEvent<HTMLInputElement>) => void;
    required?: boolean;
    min?: string | number;
    max?: string | number;
    autoComplete?: string;
    hint?: string;
    error?: string;
}

const InputField = ({
    label,
    id,
    name,
    type,
    value,
    onChange,
    onBlur,
    required,
    min,
    max,
    autoComplete,
    hint,
    error,
}: InputFieldProps) => {
    const describedBy =
        [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(' ') ||
        undefined;
    return (
        <div className="form-group">
            <label htmlFor={id}>{label}:</label>
            {hint && (
                <span id={`${id}-hint`} className="field-hint">
                    {hint}
                </span>
            )}
            <input
                type={type}
                id={id}
                name={name}
                autoComplete={autoComplete}
                value={value}
                onChange={onChange}
                onBlur={onBlur}
                required={required}
                min={min}
                max={max}
                aria-invalid={error ? 'true' : 'false'}
                aria-describedby={describedBy}
            />
            {error && (
                <p id={`${id}-error`} className="error-message" role="alert">
                    {error}
                </p>
            )}
        </div>
    );
};

interface SelectFieldProps {
    label: string;
    id: string;
    name: string;
    value: string;
    onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
    onBlur?: (e: FocusEvent<HTMLSelectElement>) => void;
    options: string[];
    error?: string;
    emptyLabel?: string;
}

const SelectField = ({
    label,
    id,
    name,
    value,
    onChange,
    onBlur,
    options,
    error,
    emptyLabel = 'No options available',
}: SelectFieldProps) => {
    const noOptions = options.length === 0;
    return (
        <div className="form-group">
            <label htmlFor={id}>{label}:</label>
            <select
                id={id}
                name={name}
                value={value}
                onChange={onChange}
                onBlur={onBlur}
                required
                disabled={noOptions}
                aria-invalid={error ? 'true' : 'false'}
                aria-describedby={error ? `${id}-error` : undefined}
            >
                {noOptions ? (
                    <option value="">{emptyLabel}</option>
                ) : (
                    options.map((option) => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    ))
                )}
            </select>
            {error && (
                <p id={`${id}-error`} className="error-message" role="alert">
                    {error}
                </p>
            )}
        </div>
    );
};

type FormErrors = {
    name: string;
    email: string;
    date: string;
    time: string;
    guests: string;
};

// Guests is held as the raw typed text (so the field can be empty) and
// converted to a number on submit.
type BookingFormState = Omit<BookingFormData, 'guests'> & { guests: string };

interface BookingFormProps {
    availableTimes?: string[];
    dispatch: Dispatch<TimesAction>;
    submitForm: (formData: BookingFormData) => boolean;
}

const BookingForm = ({ availableTimes = [], dispatch, submitForm }: BookingFormProps) => {
    const minDate = todayISO();

    const [formData, setFormData] = useState<BookingFormState>({
        name: '',
        email: '',
        date: '',
        time: availableTimes[0] || '', // First available slot
        guests: '1', // Raw text; converted to a number on submit.
        occasion: 'Birthday', // Default occasion
    });

    // The chosen time, clamped to the slots currently on offer. Derived during
    // render (no effect needed): if the stored choice is no longer available —
    // e.g. after the date changed — fall back to the first open slot.
    const selectedTime =
        formData.time && availableTimes.includes(formData.time)
            ? formData.time
            : (availableTimes[0] ?? '');

    // Before a date is picked (or after it is cleared) there are no times to
    // show, but the field should ask for a date, not claim the date is full.
    const noDateChosen = formData.date === '';

    const [errors, setErrors] = useState<FormErrors>({
        name: '',
        email: '',
        date: '',
        time: '',
        guests: '',
    });

    const [touched, setTouched] = useState<Record<string, boolean>>({});

    // Shown when a valid reservation still could not be saved.
    const [submitError, setSubmitError] = useState('');

    // Tells the guest, in view and aloud, when changing the date moved them off
    // the time they had picked.
    const [timeNotice, setTimeNotice] = useState('');

    // Validate a single field and return its error message ('' when valid)
    const validateField = (name: string, value: string | number): string => {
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
                if (date < minDate) return 'Date cannot be in the past.';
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

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {
            name: validateField('name', formData.name),
            email: validateField('email', formData.email),
            date: validateField('date', formData.date),
            time: validateField('time', selectedTime),
            guests: validateField('guests', formData.guests),
        };

        setErrors(newErrors);
        setTouched({ name: true, email: true, date: true, time: true, guests: true });
        return Object.values(newErrors).every((error) => error === '');
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;

        // Refresh available times when the date changes: the page fetches the
        // times here and hands them to the reducer, which only stores them.
        if (name === 'date') {
            const newTimes = value ? availableTimesFor(value) : [];
            dispatch({ type: 'UPDATE_TIMES', times: newTimes });

            // Date cleared: the times go away and any chosen time is dropped, so
            // a stale slot can't be submitted. No "replaced" note — there is no
            // new date it would refer to; the field just asks for a date again.
            if (!value) {
                setTimeNotice('');
                setFormData((prev) => ({ ...prev, date: '', time: '' }) as BookingFormState);
                if (touched.date) {
                    setErrors((prev) => ({ ...prev, date: validateField('date', '') }));
                }
                return;
            }

            // If the guest had picked a time the new date doesn't offer, move
            // them to the first open slot and say so, instead of swapping it
            // silently (the chosen time is otherwise replaced without a word).
            if (formData.time && !newTimes.includes(formData.time)) {
                const replacement = newTimes[0] ?? '';
                setTimeNotice(
                    replacement
                        ? `${formData.time} isn't available on that date, so we've moved you to ${replacement}.`
                        : `${formData.time} isn't available on that date. Pick another date to see open times.`,
                );
                setFormData(
                    (prev) => ({ ...prev, date: value, time: replacement }) as BookingFormState,
                );
                if (touched.date) {
                    setErrors((prev) => ({ ...prev, date: validateField('date', value) }));
                }
                return;
            }

            setTimeNotice('');
        } else if (name === 'time') {
            // The guest is choosing a time themselves, so drop any earlier
            // "we moved you" note.
            setTimeNotice('');
        }

        // Keep the raw text, so clearing a field (e.g. guests) leaves it empty.
        setFormData((prev) => ({ ...prev, [name]: value }) as BookingFormState);

        // Re-validate on change only once the field has been touched
        if (touched[name]) {
            setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
        }
    };

    const handleBlur = (e: FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setTouched((prev) => ({ ...prev, [name]: true }));
        setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!validateForm()) return;

        // A slot can pass while the form sits open, but only for today — future
        // dates always offer the same slots. availableTimes was computed when the
        // date was picked and isn't refreshed on its own, and the check above
        // only confirms a time is chosen. For today, re-read the slots still open
        // and, if the chosen one has gone, refresh the list, move the choice and
        // stop — so a time that has passed can't be booked.
        if (formData.date === todayISO()) {
            const currentTimes = availableTimesFor(formData.date);
            if (!currentTimes.includes(selectedTime)) {
                dispatch({ type: 'UPDATE_TIMES', times: currentTimes });
                setFormData(
                    (prev) => ({ ...prev, time: currentTimes[0] ?? '' }) as BookingFormState,
                );
                setTouched((prev) => ({ ...prev, time: true }));
                setErrors((prev) => ({
                    ...prev,
                    time: currentTimes.length
                        ? 'That time has passed. Please choose another.'
                        : 'No times are left for that date. Please choose another date.',
                }));
                return;
            }
        }

        // Trim name and email so what is saved matches what was validated.
        const saved = submitForm({
            ...formData,
            name: formData.name.trim(),
            email: formData.email.trim(),
            time: selectedTime,
            guests: Number(formData.guests),
        });
        setSubmitError(saved ? '' : 'Sorry, we could not save your reservation. Please try again.');
    };

    return (
        <section className="booking-form-section">
            <h2>Reservation Form</h2>
            {/* noValidate: the form's own role="alert" messages are shown, not
                the browser's native bubbles, so errors stay accessible and tested. */}
            <form className="booking-form" onSubmit={handleSubmit} noValidate>
                <p className="form-note">All fields are required.</p>
                <InputField
                    label="Name"
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    error={errors.name}
                />

                <InputField
                    label="Email"
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    error={errors.email}
                />

                <InputField
                    label="Choose date"
                    id="res-date"
                    name="date"
                    type="date"
                    value={formData.date}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    min={minDate}
                    error={errors.date}
                />

                <SelectField
                    label="Choose time"
                    id="res-time"
                    name="time"
                    value={selectedTime}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    options={availableTimes}
                    error={errors.time}
                    emptyLabel={
                        noDateChosen
                            ? 'Choose a date to see times'
                            : 'No times available — choose another date'
                    }
                />

                {/* Announce a full date to screen readers: the time select is
                    disabled when empty, so the keyboard skips past it silently.
                    Only once a date is chosen, and not when the notice below is
                    already saying the same thing, so it isn't announced twice. */}
                <p className="sr-only" role="status">
                    {!noDateChosen && availableTimes.length === 0 && !timeNotice
                        ? 'No times available — choose another date.'
                        : ''}
                </p>

                {/* Seen and read aloud: tells the guest when choosing a new date
                    moved them off the time they had picked. Always in the DOM
                    (empty when there's nothing to say) so screen readers announce
                    the text when it changes — a live region added together with
                    its text may go unread (WCAG 4.1.3). It collapses to nothing
                    on screen while empty (see .time-notice:empty). */}
                <p className="time-notice" role="status">
                    {timeNotice}
                </p>

                <InputField
                    label="Number of guests"
                    id="guests"
                    name="guests"
                    type="number"
                    value={formData.guests}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    min="1"
                    max="10"
                    required
                    hint="Between 1 and 10"
                    error={errors.guests}
                />

                <SelectField
                    label="Occasion"
                    id="occasion"
                    name="occasion"
                    value={formData.occasion}
                    onChange={handleChange}
                    options={['Birthday', 'Anniversary']}
                />

                {submitError && (
                    <p className="error-message" role="alert">
                        {submitError}
                    </p>
                )}

                <input type="submit" value="Make Your Reservation" className="submit-btn" />
            </form>
        </section>
    );
};

export default BookingForm;

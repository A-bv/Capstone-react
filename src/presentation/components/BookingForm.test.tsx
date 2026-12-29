import { render, screen, fireEvent } from '@testing-library/react';
import type { Dispatch } from 'react';
import BookingForm from './BookingForm';
import { availableTimesFor, type TimesAction } from '../../logic/bookingReducer';
import type { BookingFormData } from '../../data/api';

interface RenderProps {
    dispatch?: Dispatch<TimesAction>;
    submitForm?: (formData: BookingFormData) => boolean;
}

const renderForm = (props: RenderProps = {}) =>
    render(
        <BookingForm
            availableTimes={['17:00', '18:00', '19:00']}
            dispatch={props.dispatch ?? (() => {})}
            submitForm={props.submitForm ?? (() => true)}
        />,
    );

// A date comfortably in the future so past-date validation always passes.
const FUTURE_DATE = '2099-12-25';

describe('BookingForm Component', () => {
    test('renders form elements', () => {
        renderForm();
        expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/choose date/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/choose time/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
    });

    test('name and email carry autocomplete hints', () => {
        renderForm();
        expect(screen.getByLabelText(/name/i)).toHaveAttribute('autocomplete', 'name');
        expect(screen.getByLabelText(/email/i)).toHaveAttribute('autocomplete', 'email');
    });

    test('states that fields are required and the guests range', () => {
        renderForm();
        expect(screen.getByText(/all fields are required/i)).toBeInTheDocument();
        expect(screen.getByText(/between 1 and 10/i)).toBeInTheDocument();
        // The range is tied to the field, so it is read out with it.
        expect(screen.getByLabelText(/number of guests/i)).toHaveAccessibleDescription(
            /between 1 and 10/i,
        );
    });

    test('displays validation messages', () => {
        renderForm();
        fireEvent.blur(screen.getByLabelText(/name/i));
        fireEvent.blur(screen.getByLabelText(/email/i));
        fireEvent.blur(screen.getByLabelText(/choose date/i));

        expect(screen.queryByText(/enter your name/i)).toBeInTheDocument();
        expect(screen.queryByText(/enter an email/i)).toBeInTheDocument();
        expect(screen.queryByText(/date is required/i)).toBeInTheDocument();
    });

    test('asks for a date before one is chosen, rather than claiming none are left', () => {
        render(<BookingForm availableTimes={[]} dispatch={() => {}} submitForm={() => true} />);
        expect(screen.getByText(/choose a date to see times/i)).toBeInTheDocument();
        // No date yet, so neither live region announces anything.
        screen.getAllByRole('status').forEach((region) => expect(region).toBeEmptyDOMElement());
    });

    test('keeps the changed-time live region in the DOM while empty', () => {
        // It must be present before its text changes, or screen readers skip the
        // announcement (WCAG 4.1.3): a region added with its text may go unread.
        const { container } = renderForm();
        const region = container.querySelector('.time-notice');
        expect(region).toBeInTheDocument();
        expect(region).toHaveAttribute('role', 'status');
        expect(region).toBeEmptyDOMElement();
    });

    test('announces only once a chosen date has no times left', () => {
        render(<BookingForm availableTimes={[]} dispatch={() => {}} submitForm={() => true} />);
        fireEvent.change(screen.getByLabelText(/choose date/i), { target: { value: FUTURE_DATE } });

        // Exactly one of the two live regions carries the message, not both
        // saying nearly the same thing.
        const statuses = screen.getAllByRole('status');
        const announcing = statuses.filter((s) => /no times available/i.test(s.textContent || ''));
        expect(announcing).toHaveLength(1);
        statuses
            .filter((s) => !announcing.includes(s))
            .forEach((s) => expect(s).toBeEmptyDOMElement());
    });

    test('keeps the announcements empty while times are on offer', () => {
        renderForm();
        screen.getAllByRole('status').forEach((region) => expect(region).toBeEmptyDOMElement());
    });

    test('shows error for invalid number of guests', () => {
        renderForm();
        const guestsInput = screen.getByLabelText(/number of guests/i);

        fireEvent.change(guestsInput, { target: { value: '11' } });
        fireEvent.blur(guestsInput);

        expect(
            screen.queryByText(/number of guests must be a whole number between 1 and 10/i),
        ).toBeInTheDocument();
    });

    test('shows error for a fractional number of guests', () => {
        renderForm();
        const guestsInput = screen.getByLabelText(/number of guests/i);

        fireEvent.change(guestsInput, { target: { value: '2.5' } });
        fireEvent.blur(guestsInput);

        expect(screen.queryByText(/number of guests must be a whole number/i)).toBeInTheDocument();
    });

    test('keeps the guests field empty when cleared', () => {
        renderForm();
        const guests = screen.getByLabelText(/number of guests/i);

        fireEvent.change(guests, { target: { value: '' } });

        expect(guests).toHaveValue(null);
    });

    test('turns off native validation so its own errors are the ones shown', () => {
        const { container } = renderForm();
        expect(container.querySelector('.booking-form')).toHaveAttribute('novalidate');
    });

    test('accepts real names across scripts, with marks, periods and apostrophes', () => {
        renderForm();
        const nameInput = screen.getByLabelText(/name/i);

        const names = [
            'John Smith',
            'José', // precomposed é
            'Jose\u0301', // decomposed: e + a combining acute accent
            "O'Brien",
            'Anne-Marie',
            'St. John',
            'John Smith Jr.',
            'प्रिया', // Devanagari, ends in a vowel sign (a combining mark)
        ];
        for (const name of names) {
            fireEvent.change(nameInput, { target: { value: name } });
            fireEvent.blur(nameInput);
            expect(screen.queryByText(/enter your name/i)).not.toBeInTheDocument();
        }
    });

    test('rejects a single-character name', () => {
        renderForm();
        const nameInput = screen.getByLabelText(/name/i);

        fireEvent.change(nameInput, { target: { value: 'J' } });
        fireEvent.blur(nameInput);

        expect(screen.queryByText(/enter your name/i)).toBeInTheDocument();
    });

    test('rejects an email with trailing text (anchored pattern)', () => {
        renderForm();
        const emailInput = screen.getByLabelText(/email/i);

        fireEvent.change(emailInput, { target: { value: 'john@example.com hello' } });
        fireEvent.blur(emailInput);

        expect(screen.getByText(/enter an email/i)).toBeInTheDocument();
    });

    test('fills out the form correctly', () => {
        renderForm();
        fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'John' } });
        fireEvent.change(screen.getByLabelText(/email/i), {
            target: { value: 'john@example.com' },
        });
        fireEvent.change(screen.getByLabelText(/choose date/i), {
            target: { value: FUTURE_DATE },
        });
        fireEvent.change(screen.getByLabelText(/choose time/i), { target: { value: '18:00' } });
        fireEvent.change(screen.getByLabelText(/number of guests/i), { target: { value: '2' } });

        expect(screen.getByLabelText(/name/i)).toHaveValue('John');
        expect(screen.getByLabelText(/email/i)).toHaveValue('john@example.com');
        expect(screen.getByLabelText(/choose date/i)).toHaveValue(FUTURE_DATE);
        expect(screen.getByLabelText(/choose time/i)).toHaveValue('18:00');
        expect(screen.getByLabelText(/number of guests/i)).toHaveValue(2);
    });

    test('calls submitForm with the entered details on a valid submit', () => {
        const submitForm = vi.fn();
        const { container } = renderForm({ submitForm });

        fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'John' } });
        fireEvent.change(screen.getByLabelText(/email/i), {
            target: { value: 'john@example.com' },
        });
        fireEvent.change(screen.getByLabelText(/choose date/i), {
            target: { value: FUTURE_DATE },
        });
        fireEvent.change(screen.getByLabelText(/choose time/i), { target: { value: '18:00' } });
        fireEvent.change(screen.getByLabelText(/number of guests/i), { target: { value: '2' } });

        fireEvent.submit(container.querySelector('.booking-form')!);

        expect(submitForm).toHaveBeenCalledTimes(1);
        expect(submitForm).toHaveBeenCalledWith({
            name: 'John',
            email: 'john@example.com',
            date: FUTURE_DATE,
            time: '18:00',
            guests: 2,
            occasion: 'Birthday',
        });
    });

    test('shows a message when a valid reservation cannot be saved', () => {
        const { container } = renderForm({ submitForm: () => false });

        fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'John' } });
        fireEvent.change(screen.getByLabelText(/email/i), {
            target: { value: 'john@example.com' },
        });
        fireEvent.change(screen.getByLabelText(/choose date/i), {
            target: { value: FUTURE_DATE },
        });
        fireEvent.change(screen.getByLabelText(/choose time/i), { target: { value: '18:00' } });
        fireEvent.change(screen.getByLabelText(/number of guests/i), { target: { value: '2' } });

        fireEvent.submit(container.querySelector('.booking-form')!);

        expect(screen.getByText(/could not save your reservation/i)).toBeInTheDocument();
    });

    test('trims whitespace around the name and email on submit', () => {
        const submitForm = vi.fn(() => true);
        const { container } = renderForm({ submitForm });

        fireEvent.change(screen.getByLabelText(/name/i), { target: { value: '  John Smith  ' } });
        fireEvent.change(screen.getByLabelText(/email/i), {
            target: { value: '  john@example.com  ' },
        });
        fireEvent.change(screen.getByLabelText(/choose date/i), { target: { value: FUTURE_DATE } });
        fireEvent.change(screen.getByLabelText(/choose time/i), { target: { value: '18:00' } });
        fireEvent.change(screen.getByLabelText(/number of guests/i), { target: { value: '2' } });

        fireEvent.submit(container.querySelector('.booking-form')!);

        expect(submitForm).toHaveBeenCalledWith(
            expect.objectContaining({ name: 'John Smith', email: 'john@example.com' }),
        );
    });

    test('does not submit when required fields are invalid', () => {
        const submitForm = vi.fn();
        const { container } = renderForm({ submitForm });

        fireEvent.submit(container.querySelector('.booking-form')!);

        expect(submitForm).not.toHaveBeenCalled();
        expect(screen.getByText(/enter your name/i)).toBeInTheDocument();
        expect(screen.getByText(/enter an email/i)).toBeInTheDocument();
        expect(screen.getByText(/date is required/i)).toBeInTheDocument();
    });

    test('does not submit a reservation for a past date', () => {
        const submitForm = vi.fn();
        const { container } = renderForm({ submitForm });

        fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'John' } });
        fireEvent.change(screen.getByLabelText(/email/i), {
            target: { value: 'john@example.com' },
        });
        fireEvent.change(screen.getByLabelText(/choose date/i), {
            target: { value: '2000-01-01' },
        });

        fireEvent.submit(container.querySelector('.booking-form')!);

        expect(submitForm).not.toHaveBeenCalled();
        expect(screen.getByText(/date cannot be in the past/i)).toBeInTheDocument();
    });

    test('computes the times for the chosen date and dispatches them', () => {
        const dispatch = vi.fn();
        renderForm({ dispatch });

        fireEvent.change(screen.getByLabelText(/choose date/i), { target: { value: FUTURE_DATE } });

        // The page computes the times and hands them to the reducer, which only
        // stores them — the action carries the times, not the raw date.
        expect(dispatch).toHaveBeenCalledWith({
            type: 'UPDATE_TIMES',
            times: availableTimesFor(FUTURE_DATE),
        });
    });

    test('falls back to the first slot when the chosen time is no longer offered', () => {
        const { rerender } = render(
            <BookingForm
                availableTimes={['17:00', '18:00', '19:00']}
                dispatch={() => {}}
                submitForm={() => true}
            />,
        );

        fireEvent.change(screen.getByLabelText(/choose time/i), { target: { value: '19:00' } });
        expect(screen.getByLabelText(/choose time/i)).toHaveValue('19:00');

        // A new date brings different slots, so the earlier choice is gone.
        rerender(
            <BookingForm
                availableTimes={['20:00', '21:00']}
                dispatch={() => {}}
                submitForm={() => true}
            />,
        );

        expect(screen.getByLabelText(/choose time/i)).toHaveValue('20:00');
    });

    test('does not book a time that has passed since the date was picked', () => {
        // A slot can pass while the form sits open; submit must re-check it, not
        // just that a time is chosen. Only Date is faked, so Testing Library's
        // own timers keep working.
        vi.useFakeTimers({ toFake: ['Date'] });
        try {
            const submitForm = vi.fn(() => true);
            const dispatch = vi.fn();

            // Early on a day whose mock offers several evening slots, all open.
            vi.setSystemTime(new Date(2099, 11, 20, 0, 1, 0));
            const iso = '2099-12-20';
            const openSlots = availableTimesFor(iso);
            expect(openSlots).toContain('18:00');

            const { container } = render(
                <BookingForm
                    availableTimes={openSlots}
                    dispatch={dispatch}
                    submitForm={submitForm}
                />,
            );

            fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'John' } });
            fireEvent.change(screen.getByLabelText(/email/i), {
                target: { value: 'john@example.com' },
            });
            fireEvent.change(screen.getByLabelText(/choose date/i), { target: { value: iso } });
            fireEvent.change(screen.getByLabelText(/choose time/i), { target: { value: '18:00' } });

            // The clock moves past 18:00 before the form is sent.
            vi.setSystemTime(new Date(2099, 11, 20, 18, 30, 0));
            fireEvent.submit(container.querySelector('.booking-form')!);

            // The passed slot is not booked; the guest is told and moved off it.
            expect(submitForm).not.toHaveBeenCalled();
            expect(screen.getByText(/has passed/i)).toBeInTheDocument();
            expect(screen.getByLabelText(/choose time/i)).not.toHaveValue('18:00');
        } finally {
            vi.useRealTimers();
        }
    });
});

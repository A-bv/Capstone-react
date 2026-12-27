import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import Booking from './Booking';

// Mock the reservation API so the test does not depend on the seeded-random
// times for the real current date: fetchAPI always offers the same slots and
// submitAPI always succeeds.
vi.mock('../../data/api', () => ({
    fetchAPI: () => ['17:00', '18:00', '19:00'],
    submitAPI: () => true,
}));

// A date comfortably in the future so past-date validation always passes.
const FUTURE_DATE = '2099-12-25';

const renderBooking = () =>
    render(
        <MemoryRouter initialEntries={['/booking']}>
            <Routes>
                <Route path="/booking" element={<Booking />} />
                <Route path="/confirmed" element={<h1>Booking confirmed</h1>} />
            </Routes>
        </MemoryRouter>,
    );

const fillValidForm = () => {
    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'John' } });
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'john@example.com' } });
    fireEvent.change(screen.getByLabelText(/choose date/i), { target: { value: FUTURE_DATE } });
    fireEvent.change(screen.getByLabelText(/choose time/i), { target: { value: '18:00' } });
    fireEvent.change(screen.getByLabelText(/number of guests/i), { target: { value: '2' } });
};

describe('Booking', () => {
    test('submits a valid reservation and navigates to the confirmation page', () => {
        const { container } = renderBooking();
        fillValidForm();

        fireEvent.submit(container.querySelector('.booking-form')!);

        expect(screen.getByRole('heading', { name: /booking confirmed/i })).toBeInTheDocument();
    });

    test('stays on the booking page when the form is invalid', () => {
        const { container } = renderBooking();

        fireEvent.submit(container.querySelector('.booking-form')!);

        expect(
            screen.queryByRole('heading', { name: /booking confirmed/i }),
        ).not.toBeInTheDocument();
        expect(screen.getByText(/enter your name/i)).toBeInTheDocument();
    });

    test('offers no times until a date is chosen', () => {
        renderBooking();

        // The time field asks for a date and is disabled, with no slots yet.
        const timeField = screen.getByLabelText(/choose time/i);
        expect(timeField).toBeDisabled();
        expect(
            screen.getByRole('option', { name: /choose a date to see times/i }),
        ).toBeInTheDocument();
        expect(screen.queryByRole('option', { name: '17:00' })).not.toBeInTheDocument();
    });
});

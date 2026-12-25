import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import ConfirmedBooking from './ConfirmedBooking';

const renderAt = (state?: { booked: boolean }) =>
    render(
        <MemoryRouter initialEntries={[{ pathname: '/confirmed', state }]}>
            <Routes>
                <Route path="/confirmed" element={<ConfirmedBooking />} />
                <Route path="/booking" element={<h1>Reserve a table</h1>} />
            </Routes>
        </MemoryRouter>,
    );

describe('ConfirmedBooking', () => {
    test('shows the confirmation after a successful booking', () => {
        renderAt({ booked: true });

        expect(screen.getByRole('heading', { name: /booking confirmed/i })).toBeInTheDocument();
    });

    test('redirects to the booking page when visited directly', () => {
        renderAt();

        expect(
            screen.queryByRole('heading', { name: /booking confirmed/i }),
        ).not.toBeInTheDocument();
        expect(screen.getByRole('heading', { name: /reserve a table/i })).toBeInTheDocument();
    });
});

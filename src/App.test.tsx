import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

// App provides its own HashRouter, so render it directly.
describe('App routing', () => {
    test('sets the page title and moves focus to the heading on a page change', () => {
        render(<App />);

        // Landing page: its title is set and its heading holds focus.
        expect(document.title).toBe('Little Lemon');
        expect(screen.getByRole('heading', { level: 1, name: 'Little Lemon' })).toHaveFocus();

        // Follow the Booking link.
        fireEvent.click(screen.getByRole('link', { name: 'Booking' }));

        expect(document.title).toBe('Little Lemon: Book a Table');
        expect(screen.getByRole('heading', { level: 1, name: 'Book a Table' })).toHaveFocus();
    });
});

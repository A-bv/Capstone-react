import { createRef } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Nav from './Nav';

const renderNav = () =>
    render(
        <MemoryRouter>
            <Nav aboutUsRef={createRef<HTMLDivElement>()} />
        </MemoryRouter>,
    );

describe('Nav', () => {
    test('renders the navigation items', () => {
        renderNav();
        expect(screen.getByRole('img', { name: /little lemon/i })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /home/i })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /booking/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /about/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /contact/i })).toBeInTheDocument();
    });

    test('closes the mobile menu after a nav link is clicked', () => {
        renderNav();
        const toggle = screen.getByRole('button', { name: /toggle menu/i });

        fireEvent.click(toggle);
        expect(toggle).toHaveAttribute('aria-expanded', 'true');

        fireEvent.click(screen.getByRole('link', { name: /home/i }));
        expect(toggle).toHaveAttribute('aria-expanded', 'false');
    });

    test('opens and closes the contact dialog', () => {
        renderNav();
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: /contact/i }));
        expect(screen.getByRole('dialog')).toBeInTheDocument();
        expect(screen.getByText(/contact details/i)).toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: /close/i }));
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    test('returns focus to the menu toggle after closing contact on a narrow screen', async () => {
        const user = userEvent.setup();
        renderNav();
        const toggle = screen.getByRole('button', { name: /toggle menu/i });

        await user.click(toggle); // open the mobile menu
        await user.click(screen.getByRole('button', { name: /contact/i }));
        await user.click(screen.getByRole('button', { name: /close/i }));

        // The Contact button is hidden with the menu, so focus goes to the toggle.
        expect(toggle).toHaveFocus();
    });

    test('returns focus to the Contact button when it stays visible', async () => {
        const user = userEvent.setup();
        renderNav();
        const contact = screen.getByRole('button', { name: /contact/i });

        await user.click(contact); // menu never opened, so the button stays put
        await user.click(screen.getByRole('button', { name: /close/i }));

        expect(contact).toHaveFocus();
    });

    test('moves focus to the About section when About is clicked on the home page', async () => {
        const user = userEvent.setup();
        const aboutUsRef = createRef<HTMLDivElement>();
        render(
            <MemoryRouter initialEntries={['/']}>
                <div ref={aboutUsRef} tabIndex={-1} data-testid="about-wrapper" />
                <Nav aboutUsRef={aboutUsRef} />
            </MemoryRouter>,
        );

        await user.click(screen.getByRole('button', { name: /about/i }));

        expect(aboutUsRef.current).toHaveFocus();
    });
});

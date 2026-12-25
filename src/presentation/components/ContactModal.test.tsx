import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ContactModal from './ContactModal';

describe('ContactModal', () => {
    test('renders as an accessible dialog with the contact details', () => {
        render(<ContactModal onClose={() => {}} />);
        const dialog = screen.getByRole('dialog');
        expect(dialog).toHaveAttribute('aria-modal', 'true');
        expect(screen.getByText(/contact details/i)).toBeInTheDocument();
    });

    test('calls onClose when the Close button is clicked', () => {
        const onClose = vi.fn();
        render(<ContactModal onClose={onClose} />);
        fireEvent.click(screen.getByRole('button', { name: /close/i }));
        expect(onClose).toHaveBeenCalledTimes(1);
    });

    test('calls onClose when Escape is pressed', () => {
        const onClose = vi.fn();
        render(<ContactModal onClose={onClose} />);
        fireEvent.keyDown(document, { key: 'Escape' });
        expect(onClose).toHaveBeenCalledTimes(1);
    });

    test('closes on a backdrop click but not on a click inside the dialog', () => {
        const onClose = vi.fn();
        const { container } = render(<ContactModal onClose={onClose} />);

        fireEvent.click(screen.getByRole('dialog'));
        expect(onClose).not.toHaveBeenCalled();

        fireEvent.click(container.querySelector('.modal-overlay')!);
        expect(onClose).toHaveBeenCalledTimes(1);
    });

    test('keeps keyboard focus inside the dialog', async () => {
        const user = userEvent.setup();
        render(<ContactModal onClose={() => {}} />);
        const closeButton = screen.getByRole('button', { name: /close/i });

        // Tab from the dialog lands on its only focusable control...
        await user.tab();
        expect(closeButton).toHaveFocus();

        // ...and tabbing on, forwards or backwards, stays trapped on it.
        await user.tab();
        expect(closeButton).toHaveFocus();

        await user.tab({ shift: true });
        expect(closeButton).toHaveFocus();
    });
});

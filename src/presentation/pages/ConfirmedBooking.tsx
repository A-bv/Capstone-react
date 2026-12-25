import { Link, Navigate, useLocation } from 'react-router-dom';
import '../styles/booking.css';

function ConfirmedBooking() {
    // Reached only right after a successful booking, which passes this flag.
    // A direct visit carries no flag, so send the guest to the form instead.
    const state = useLocation().state as { booked?: boolean } | null;
    if (!state?.booked) {
        return <Navigate to="/booking" replace />;
    }

    return (
        <div className="booking-page">
            <main className="booking-main">
                <section className="booking-form-section">
                    {/* The page's main heading; the page-change handler moves
                        focus here, which announces it to screen readers. */}
                    <h1 tabIndex={-1}>Booking Confirmed!</h1>
                    <p>Thank you — your reservation at Little Lemon has been confirmed.</p>
                    <p>We look forward to welcoming you.</p>
                    <Link to="/" className="submit-btn">
                        Back to Home
                    </Link>
                </section>
            </main>
        </div>
    );
}

export default ConfirmedBooking;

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
                <section className="booking-form-section" aria-live="polite">
                    <h2>Booking Confirmed!</h2>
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

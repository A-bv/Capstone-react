import { useReducer } from 'react';
import { useNavigate } from 'react-router-dom';
import BookingForm from './BookingForm';
import { updateTimes } from '../../logic/bookingReducer';
import { submitAPI, type BookingFormData } from '../../data/api';
import '../styles/booking.css';

function Booking() {
    // Start with no times: the form asks the guest to choose a date first, then
    // fills the times for that date. Starting with today's times would show
    // slots before a date is picked and hide the "Choose a date" prompt.
    const [availableTimes, dispatch] = useReducer(updateTimes, []);
    const navigate = useNavigate();

    const submitForm = (formData: BookingFormData): boolean => {
        if (submitAPI(formData)) {
            // Pass a flag so the confirmation page knows a booking really happened.
            navigate('/confirmed', { state: { booked: true } });
            return true;
        }
        return false;
    };

    return (
        <div className="booking-page">
            <main className="booking-main">
                <BookingForm
                    availableTimes={availableTimes}
                    dispatch={dispatch}
                    submitForm={submitForm}
                />
            </main>
        </div>
    );
}

export default Booking;

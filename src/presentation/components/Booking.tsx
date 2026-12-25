import { useReducer } from 'react';
import { useNavigate } from 'react-router-dom';
import BookingForm from './BookingForm';
import { initializeTimes, updateTimes } from '../../logic/bookingReducer';
import { submitAPI, type BookingFormData } from '../../data/api';
import '../styles/booking.css';

function Booking() {
    const [availableTimes, dispatch] = useReducer(updateTimes, undefined, initializeTimes);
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

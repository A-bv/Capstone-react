import Header from '../components/Header';
import Booking from '../components/Booking';
import wallpaper from '../../assets/wallpaper.jpg';

export function BookingPage() {
    return (
        <>
            <Header
                title="Book a Table"
                subtitle="Reserve your table at Little Lemon today!"
                description="Choose a date, time, and party size below, and we'll hold your spot."
                imageSrc={wallpaper}
                imageAlt="Little Lemon's sunlit terrace dining area"
            />
            <Booking />
        </>
    );
}

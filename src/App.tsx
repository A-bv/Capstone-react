import { useEffect, useRef, type RefObject } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Main from './components/Main';
import Nav from './components/Nav';
import Testimonials from './components/Testimonials';
import AboutUs from './components/AboutUs';
import Booking from './components/Booking';
import ConfirmedBooking from './components/ConfirmedBooking';
import ErrorBoundary from './components/ErrorBoundary';
import restaurantFood from './assets/restaurantFood.jpg';
import wallpaper from './assets/wallpaper.jpg';

// On every page change, set the document title, scroll to the top, and move
// focus to the page's main heading, so keyboard and screen-reader users land
// at the top of the new page instead of where the followed link was.
function RouteChange() {
    const { pathname } = useLocation();

    useEffect(() => {
        const titles: Record<string, string> = {
            '/': 'Little Lemon',
            '/booking': 'Little Lemon: Book a Table',
            '/confirmed': 'Little Lemon: Booking Confirmed',
        };
        document.title = titles[pathname] ?? 'Little Lemon';
        window.scrollTo(0, 0);

        const heading = document.querySelector('h1');
        if (heading instanceof HTMLElement) heading.focus({ preventScroll: true });
    }, [pathname]);

    return null;
}

function App() {
    const aboutUsRef = useRef<HTMLDivElement>(null);

    return (
        <HashRouter>
            <RouteChange />
            <div className="App">
                <Nav aboutUsRef={aboutUsRef} />
                <ErrorBoundary>
                    <Routes>
                        <Route path="/" element={<HomePageScreen aboutUsRef={aboutUsRef} />} />
                        <Route path="/booking" element={<BookingPage />} />
                        <Route path="/confirmed" element={<ConfirmedBooking />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </ErrorBoundary>
                <Footer />
            </div>
        </HashRouter>
    );
}

interface HomePageScreenProps {
    aboutUsRef: RefObject<HTMLDivElement>;
}

export function HomePageScreen({ aboutUsRef }: HomePageScreenProps) {
    return (
        <>
            <Header
                title="Little Lemon"
                subtitle="Chicago"
                description="Welcome to our delightful restaurant located in the heart of Chicago. Enjoy our fresh and delicious meals prepared with love and care."
                imageSrc={restaurantFood}
                imageAlt="A server presenting a board of Little Lemon appetizers"
            />
            <Main />
            <Testimonials />
            <div ref={aboutUsRef}>
                <AboutUs />
            </div>
        </>
    );
}

export function BookingPage() {
    return (
        <>
            <Header
                title="Book a Table"
                subtitle="Reserve your table at Little Lemon today!"
                description="Reserve your table at Little Lemon today!"
                imageSrc={wallpaper}
                imageAlt="Little Lemon's sunlit terrace dining area"
            />
            <Booking />
        </>
    );
}

export default App;

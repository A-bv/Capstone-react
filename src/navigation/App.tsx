import { useEffect, useRef, type RefObject } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Nav from '../presentation/components/Nav';
import Footer from '../presentation/components/Footer';
import ErrorBoundary from '../presentation/components/ErrorBoundary';
import { HomePageScreen } from '../presentation/pages/HomePageScreen';
import { BookingPage } from '../presentation/pages/BookingPage';
import ConfirmedBooking from '../presentation/pages/ConfirmedBooking';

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

// The routed pages, wrapped in an error boundary that resets on navigation.
// The location is read here (inside the Router) and passed as the boundary's
// reset key, so a crash on one page doesn't follow the visitor to the next.
function RoutedContent({ aboutUsRef }: { aboutUsRef: RefObject<HTMLDivElement> }) {
    const { pathname } = useLocation();
    return (
        <ErrorBoundary resetKey={pathname}>
            <Routes>
                <Route path="/" element={<HomePageScreen aboutUsRef={aboutUsRef} />} />
                <Route path="/booking" element={<BookingPage />} />
                <Route path="/confirmed" element={<ConfirmedBooking />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </ErrorBoundary>
    );
}

function App() {
    const aboutUsRef = useRef<HTMLDivElement>(null);

    return (
        <HashRouter>
            <RouteChange />
            <div className="App">
                <Nav aboutUsRef={aboutUsRef} />
                <RoutedContent aboutUsRef={aboutUsRef} />
                <Footer />
            </div>
        </HashRouter>
    );
}

export default App;

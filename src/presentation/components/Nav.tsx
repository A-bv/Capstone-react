import { useState, useEffect, useRef, useCallback, type RefObject } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import '../styles/nav.css';
import logo from '../../assets/Logo.svg';
import ContactModal from './ContactModal';

interface NavProps {
    aboutUsRef: RefObject<HTMLDivElement>;
}

function Nav({ aboutUsRef }: NavProps) {
    const [showModal, setShowModal] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    // A plain flag, not state: flipping it should not trigger a re-render.
    const pendingScroll = useRef(false);
    const toggleRef = useRef<HTMLButtonElement>(null);
    // Where focus returns when the contact dialog closes.
    const returnFocusRef = useRef<HTMLElement | null>(null);
    const navigate = useNavigate();
    const location = useLocation();

    const closeMenu = () => setIsMenuOpen(false);

    const handleContactClick = () => {
        // On a narrow screen the Contact button lives in the menu, which we
        // close here; that hides it, so send focus back to the menu toggle (it
        // stays visible) when the dialog closes. On a wide screen the button
        // stays put, so let the dialog restore focus to it.
        returnFocusRef.current = isMenuOpen ? toggleRef.current : null;
        setShowModal(true);
        closeMenu();
    };

    const scrollToAboutUs = useCallback(() => {
        // Respect "reduce motion": jump instead of smooth-scrolling when asked.
        const reduceMotion =
            window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
        aboutUsRef.current?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
        // Move focus to the section so a screen reader follows the jump.
        aboutUsRef.current?.focus({ preventScroll: true });
    }, [aboutUsRef]);

    // Scroll once we have actually landed on the home page (after navigation).
    useEffect(() => {
        if (pendingScroll.current && location.pathname === '/') {
            scrollToAboutUs();
            pendingScroll.current = false;
        }
    }, [location.pathname, scrollToAboutUs]);

    const handleNavigationToAboutUs = () => {
        closeMenu();
        if (location.pathname === '/') {
            scrollToAboutUs();
        } else {
            pendingScroll.current = true;
            navigate('/');
        }
    };

    const closeModal = () => {
        setShowModal(false);
    };

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen); // Toggle the menu open state
    };

    return (
        <nav className="navbar">
            <img src={logo} alt="Little Lemon" className="nav-logo" />
            {/* Toggle button for mobile view */}
            <button
                ref={toggleRef}
                className="menu-toggle"
                onClick={toggleMenu}
                aria-label="Toggle menu"
                aria-expanded={isMenuOpen}
                aria-controls="nav-items"
            >
                ☰
            </button>
            {/* Navigation items */}
            <ul id="nav-items" className={`nav-items ${isMenuOpen ? 'active' : ''}`}>
                <li>
                    <Link to="/" onClick={closeMenu}>
                        Home
                    </Link>
                </li>
                <li>
                    <Link to="/booking" onClick={closeMenu}>
                        Booking
                    </Link>
                </li>
                <li>
                    <button type="button" onClick={handleNavigationToAboutUs}>
                        About
                    </button>
                </li>
                <li>
                    <button type="button" onClick={handleContactClick}>
                        Contact
                    </button>
                </li>
            </ul>
            {showModal && <ContactModal onClose={closeModal} returnFocusRef={returnFocusRef} />}
        </nav>
    );
}

export default Nav;

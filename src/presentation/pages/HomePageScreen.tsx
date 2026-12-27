import { type RefObject } from 'react';
import Header from '../components/Header';
import Main from '../components/Main';
import Testimonials from '../components/Testimonials';
import AboutUs from '../components/AboutUs';
import restaurantFood from '../../assets/restaurantFood.jpg';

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
            {/* tabIndex -1: not in the tab order, but can take focus when the
                "About" nav button jumps here, so a screen reader follows. */}
            <div ref={aboutUsRef} tabIndex={-1}>
                <AboutUs />
            </div>
        </>
    );
}

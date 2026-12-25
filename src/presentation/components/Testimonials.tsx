import '../styles/testimonials.css';
import customerImage1 from '../../assets/customer1.jpg';
import customerImage2 from '../../assets/customer2.jpg';

interface Testimonial {
    id: number;
    name: string;
    rating: number;
    image: string;
    comment: string;
}

const testimonialsData: Testimonial[] = [
    {
        id: 1,
        name: 'Maria Alvarez',
        rating: 5,
        image: customerImage1,
        comment:
            'The hummus and warm pita were unreal, and the greek salad tasted garden-fresh. A cozy spot in the heart of Chicago — we already booked our next visit.',
    },
    {
        id: 2,
        name: 'James Whitfield',
        rating: 4,
        image: customerImage2,
        comment:
            'Reserved a table for our anniversary and the service was warm and attentive. The lemon dessert was the perfect finish, and booking online took under a minute.',
    },
];

function Testimonials() {
    return (
        <section className="testimonials-section">
            <h2>Reviews</h2>
            <div className="testimonials-list">
                {testimonialsData.map((testimonial) => (
                    <div key={testimonial.id} className="testimonial">
                        <div className="testimonial-image">
                            <img src={testimonial.image} alt={testimonial.name} loading="lazy" />
                        </div>
                        <div className="testimonial-details">
                            <h3>{testimonial.name}</h3>
                            <p>{testimonial.comment}</p>
                            <div
                                className="testimonial-rating"
                                role="img"
                                aria-label={`${testimonial.rating} out of 5 stars`}
                            >
                                {renderStars(testimonial.rating)}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

function renderStars(rating: number) {
    const stars = [];
    for (let i = 0; i < rating; i++) {
        stars.push(
            <span key={i} className="star">
                &#9733;
            </span>,
        );
    }
    return stars;
}

export default Testimonials;

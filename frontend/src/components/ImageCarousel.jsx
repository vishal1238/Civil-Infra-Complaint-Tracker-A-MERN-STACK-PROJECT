import { useState, useEffect } from 'react';

const slides = [
    {
        image: '/banner1.png',
        title: 'Transforming City Infrastructure',
        description: 'Building world-class roads for smoother commutes.',
        position: { justifyContent: 'center', alignItems: 'center' },
        color: '#ffdb58' // Mustard
    },
    {
        image: '/banner4.png',
        title: 'Bridging Gaps',
        description: 'Constructing modern bridges to enhance connectivity.',
        position: { justifyContent: 'flex-start', alignItems: 'flex-end', textAlign: 'left' },
        color: '#ffffff' // White
    },
    {
        image: '/banner5.png',
        title: 'Rapid Grievance Redressal',
        description: 'Active maintenance and pothole repairs for safer streets.',
        position: { justifyContent: 'flex-end', alignItems: 'center', textAlign: 'right' },
        color: '#ffdb58' // Mustard
    },
    {
        image: '/banner6.png',
        title: 'Smart Urban Mobility',
        description: 'Expanding metro and transit networks for a greener future.',
        position: { justifyContent: 'flex-start', alignItems: 'center', textAlign: 'left' },
        color: '#ffffff' // White
    },
    {
        image: '/banner2.png',
        title: 'Clean Water for All',
        description: 'Ensuring safe and uninterrupted water supply.',
        position: { justifyContent: 'center', alignItems: 'flex-end', textAlign: 'center' },
        color: '#ffdb58' // Mustard
    },
    {
        image: '/banner3.png',
        title: 'Swachh Bharat, Swasth Bharat',
        description: 'Efficient waste management for a cleaner environment.',
        position: { justifyContent: 'flex-end', alignItems: 'flex-end', textAlign: 'right' },
        color: '#ffffff' // White
    }
];

const ImageCarousel = () => {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent(prev => (prev === slides.length - 1 ? 0 : prev + 1));
        }, 4000); // Change every 4 seconds
        return () => clearInterval(timer);
    }, []);

    const nextSlide = () => {
        setCurrent(current === slides.length - 1 ? 0 : current + 1);
    };

    const prevSlide = () => {
        setCurrent(current === 0 ? slides.length - 1 : current - 1);
    };

    return (
        <div className="carousel-container">
            <div
                className="carousel-track"
                style={{ transform: `translateX(-${current * 100}%)` }}
            >
                {slides.map((slide, index) => (
                    <div className="carousel-slide" key={index}>
                        <div
                            className="slide-image"
                            style={{
                                backgroundImage: `url(${slide.image})`,
                                justifyContent: slide.position.justifyContent,
                                alignItems: slide.position.alignItems
                            }}
                        >
                            <div className="slide-content" style={{ textAlign: slide.position.textAlign || 'center', display: 'none' }}>
                                {/* Text overlay is now handled in Home.jsx for better z-index control and consistency */}
                                <h2 style={{ color: slide.color }}>{slide.title}</h2>
                                <p>{slide.description}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <button className="carousel-btn prev" onClick={prevSlide}>&#10094;</button>
            <button className="carousel-btn next" onClick={nextSlide}>&#10095;</button>

            <div className="carousel-dots">
                {slides.map((_, index) => (
                    <span
                        key={index}
                        className={`dot ${index === current ? 'active' : ''} `}
                        onClick={() => setCurrent(index)}
                    />
                ))}
            </div>
        </div>
    );
};

export default ImageCarousel;

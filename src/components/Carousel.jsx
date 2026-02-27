import React, { useState, useEffect } from 'react';
import { movieBannerData } from '../data/movies';

const Carousel = () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % movieBannerData.length);
        }, 5000); // Faster for demo purposes, original was 10s
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="carousel-container">
            <div className="carousel">
                {movieBannerData.map((movie, i) => (
                    <div
                        key={i}
                        className="slider"
                        style={{
                            display: i === index ? 'block' : 'none',
                            width: '100%'
                        }}
                    >
                        <img src={movie.image} alt={`Banner ${i}`} style={{ width: '100%' }} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Carousel;

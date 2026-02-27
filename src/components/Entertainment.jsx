import React from 'react';
import { entertainmentCards } from '../data/movies';

const Entertainment = () => {
    return (
        <>
            <h1 className="title-enter">The Best of Entertainment</h1>
            <div className="enter-list">
                <div className="enter-container">
                    {entertainmentCards.map((img, index) => (
                        <div key={index} className="card">
                            <img src={img} className="card-img" alt={`Enter ${index + 1}`} />
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default Entertainment;

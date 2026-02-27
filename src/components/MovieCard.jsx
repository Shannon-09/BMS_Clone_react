import React from 'react';

const MovieCard = ({ image, title, genre, votes, rating, isLike }) => {
    return (
        <div className="movie">
            <div className="card">
                <img src={image} className="card-img" alt={title} />
                <div className="card-body">
                    <ion-icon name={isLike ? "thumbs-up-sharp" : "heart-sharp"} style={isLike ? { color: 'green' } : {}}></ion-icon>
                    <p>{rating} &ThinSpace; {votes}</p>
                </div>
            </div>
            <h3>{title}</h3>
            <p className="detail">{genre}</p>
        </div>
    );
};

export default MovieCard;

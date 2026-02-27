import React from 'react';
import MovieCard from './MovieCard';
import { recommendedMovies } from '../data/movies';

const Movies = () => {
    return (
        <>
            <h1 className="title">Recommended Movies</h1>
            <div className="movies-list">
                <div className="card-container">
                    {recommendedMovies.map((movie, index) => (
                        <MovieCard key={index} {...movie} />
                    ))}
                </div>
            </div>
        </>
    );
};

export default Movies;

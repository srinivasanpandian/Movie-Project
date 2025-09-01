import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import TrailerModal from './TrailerModal';
import './MovieRow.css';

const MovieRow = ({ title, fetchUrl, imageBaseUrl, apiKey, mediaType = 'movie' }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [trailerMovieId, setTrailerMovieId] = useState(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        const response = await axios.get(fetchUrl);
        setMovies(response.data.results || []);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch movies');
        setLoading(false);
        console.error('Error fetching movies:', err);
      }
    };

    fetchMovies();
  }, [fetchUrl]);

  if (loading) {
    return (
      <div className="movie-row">
        <h2 className="row-title">{title}</h2>
        <div className="row-loading">
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="movie-row">
        <h2 className="row-title">{title}</h2>
        <div className="row-error">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="movie-row">
      <h2 className="row-title">{title}</h2>
      <div className="row-posters">
        {movies.map((movie) => (
          <Link 
            to={`/${mediaType}/${movie.id}`} 
            key={movie.id} 
            className="movie-poster"
          >
            <div className="poster-container">
              <img
                src={`${imageBaseUrl}/w500${movie.poster_path}`}
                alt={movie.title}
                className="poster-image"
                loading="lazy"
              />
              <button
                type="button"
                className="poster-play"
                onClick={(e) => { e.preventDefault(); setTrailerMovieId(movie.id); }}
                aria-label={`Play trailer for ${movie.title}`}
              >
                ▶
              </button>
              <div className="poster-overlay">
                <div className="poster-info">
                  <h3 className="poster-title">{movie.title}</h3>
                  <div className="poster-meta">
                    <span className="poster-rating">
                      ⭐ {movie.vote_average?.toFixed(1) || 'N/A'}
                    </span>
                    <span className="poster-year">
                      {movie.release_date?.split('-')[0] || 'N/A'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
      <TrailerModal
        isOpen={!!trailerMovieId}
        onClose={() => setTrailerMovieId(null)}
        mediaType={mediaType}
        mediaId={trailerMovieId}
        apiKey={apiKey}
      />
    </div>
  );
};

export default MovieRow;

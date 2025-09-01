import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import TrailerModal from './TrailerModal';
import './MovieDetail.css';
import { addToMyList, isInMyList, removeFromMyList } from './listStorage';

const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [similarMovies, setSimilarMovies] = useState([]);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);
  const [inList, setInList] = useState(false);

  const API_KEY = '9bc6fba667ba42ae077a9f0d581911ae'; // User's actual API key
  const BASE_URL = 'https://api.themoviedb.org/3';
  const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        setLoading(true);
        const [movieResponse, similarResponse] = await Promise.all([
          axios.get(`${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`),
          axios.get(`${BASE_URL}/movie/${id}/similar?api_key=${API_KEY}&language=en-US&page=1`)
        ]);

        setMovie(movieResponse.data);
        setSimilarMovies(similarResponse.data.results?.slice(0, 6) || []);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch movie details');
        setLoading(false);
        console.error('Error fetching movie details:', err);
      }
    };

    fetchMovieDetails();
  }, [id, API_KEY]);

  useEffect(() => {
    setInList(isInMyList('movie', Number(id)));
  }, [id]);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading movie details...</p>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="error-container">
        <h2>Oops! Something went wrong</h2>
        <p>{error || 'Movie not found'}</p>
        <Link to="/" className="btn btn-primary">Back to Home</Link>
      </div>
    );
  }

  const formatRuntime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="movie-detail">
      {/* Hero Section */}
      <div className="detail-hero">
        <div className="detail-background">
          <img
            src={`${IMAGE_BASE_URL}/original${movie.backdrop_path}`}
            alt={movie.title}
            className="detail-background-image"
          />
          <div className="detail-overlay"></div>
        </div>
        
        <div className="detail-content">
          <div className="detail-poster">
            <img
              src={`${IMAGE_BASE_URL}/w500${movie.poster_path}`}
              alt={movie.title}
              className="detail-poster-image"
            />
          </div>
          
          <div className="detail-info">
            <h1 className="detail-title">{movie.title}</h1>
            
            <div className="detail-meta">
              <span className="detail-rating">⭐ {movie.vote_average?.toFixed(1)}</span>
              <span className="detail-year">{movie.release_date?.split('-')[0]}</span>
              <span className="detail-runtime">{formatRuntime(movie.runtime)}</span>
              <span className="detail-status">{movie.status}</span>
            </div>
            
            <div className="detail-genres">
              {movie.genres?.map(genre => (
                <span key={genre.id} className="genre-tag">{genre.name}</span>
              ))}
            </div>
            
            <p className="detail-overview">{movie.overview}</p>
            
            <div className="detail-buttons">
              <button className="btn btn-primary" onClick={() => setIsTrailerOpen(true)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z"/>
                </svg>
                Play Trailer
              </button>
              <button className="btn btn-secondary" onClick={() => {
                if (!movie) return;
                if (inList) {
                  removeFromMyList('movie', Number(id));
                  setInList(false);
                } else {
                  addToMyList({ mediaType: 'movie', id: Number(id), title: movie.title, poster_path: movie.poster_path });
                  setInList(true);
                }
              }}>
                {inList ? 'Remove from List' : 'Add to List'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Details */}
      <div className="detail-sections">
        <div className="detail-section">
          <h3>Release Date</h3>
          <p>{formatDate(movie.release_date)}</p>
        </div>
        
        {movie.budget > 0 && (
          <div className="detail-section">
            <h3>Budget</h3>
            <p>${movie.budget.toLocaleString()}</p>
          </div>
        )}
        
        {movie.revenue > 0 && (
          <div className="detail-section">
            <h3>Revenue</h3>
            <p>${movie.revenue.toLocaleString()}</p>
          </div>
        )}
        
        {movie.original_language && (
          <div className="detail-section">
            <h3>Original Language</h3>
            <p>{movie.original_language.toUpperCase()}</p>
          </div>
        )}
      </div>

      {/* Similar Movies */}
      {similarMovies.length > 0 && (
        <div className="similar-movies">
          <h3>Similar Movies</h3>
          <div className="similar-grid">
            {similarMovies.map(similarMovie => (
              <Link 
                key={similarMovie.id} 
                to={`/movie/${similarMovie.id}`}
                className="similar-movie"
              >
                <img
                  src={`${IMAGE_BASE_URL}/w200${similarMovie.poster_path}`}
                  alt={similarMovie.title}
                  className="similar-poster"
                />
                <h4 className="similar-title">{similarMovie.title}</h4>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="back-button">
        <Link to="/" className="btn btn-secondary">
          ← Back to Home
        </Link>
      </div>
      <TrailerModal
        isOpen={isTrailerOpen}
        onClose={() => setIsTrailerOpen(false)}
        mediaType="movie"
        mediaId={id}
        apiKey={API_KEY}
      />
    </div>
  );
};

export default MovieDetail;

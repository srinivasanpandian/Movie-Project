import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MovieRow from './MovieRow';
import TrailerModal from './TrailerModal';
import './Home.css';

const Home = () => {
  const [featuredMovie, setFeaturedMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);

  const API_KEY = '9bc6fba667ba42ae077a9f0d581911ae'; // User's actual API key
  const BASE_URL = 'https://api.themoviedb.org/3';
  const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

  useEffect(() => {
    const fetchFeaturedMovie = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `${BASE_URL}/trending/movie/week?api_key=${API_KEY}&language=en-US`
        );
        
        if (response.data.results && response.data.results.length > 0) {
          setFeaturedMovie(response.data.results[0]);
        }
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch featured movie');
        setLoading(false);
        console.error('Error fetching featured movie:', err);
      }
    };

    fetchFeaturedMovie();
  }, [API_KEY]);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading amazing content...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>Oops! Something went wrong</h2>
        <p>{error}</p>
        <p>Please check your API key and try again.</p>
      </div>
    );
  }

  return (
    <div className="home">
      {/* Hero Section */}
      {featuredMovie && (
        <section className="hero-section">
          <div className="hero-background">
            <img
              src={`${IMAGE_BASE_URL}/original${featuredMovie.backdrop_path}`}
              alt={featuredMovie.title}
              className="hero-image"
            />
            <div className="hero-overlay"></div>
          </div>
          
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">{featuredMovie.title}</h1>
              <p className="hero-description">{featuredMovie.overview}</p>
              <div className="hero-buttons">
                <button className="btn btn-primary" onClick={() => setIsTrailerOpen(true)}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                  Play
                </button>
                <button className="btn btn-secondary">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                  More Info
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      <TrailerModal
        isOpen={isTrailerOpen}
        onClose={() => setIsTrailerOpen(false)}
        mediaType="movie"
        mediaId={featuredMovie?.id}
        apiKey={API_KEY}
      />

      {/* Movie Rows */}
      <div className="movie-rows">
        <MovieRow 
          title="Trending Now" 
          fetchUrl={`${BASE_URL}/trending/movie/week?api_key=${API_KEY}&language=en-US`}
          imageBaseUrl={IMAGE_BASE_URL}
          apiKey={API_KEY}
        />
        <MovieRow 
          title="Popular Movies" 
          fetchUrl={`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`}
          imageBaseUrl={IMAGE_BASE_URL}
          apiKey={API_KEY}
        />
        <MovieRow 
          title="Top Rated" 
          fetchUrl={`${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=en-US&page=1`}
          imageBaseUrl={IMAGE_BASE_URL}
          apiKey={API_KEY}
        />
        <MovieRow 
          title="Upcoming" 
          fetchUrl={`${BASE_URL}/movie/upcoming?api_key=${API_KEY}&language=en-US&page=1`}
          imageBaseUrl={IMAGE_BASE_URL}
          apiKey={API_KEY}
        />
      </div>
    </div>
  );
};

export default Home;

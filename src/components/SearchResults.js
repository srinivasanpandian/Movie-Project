import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import axios from 'axios';
import TrailerModal from './TrailerModal';
import './SearchResults.css';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalResults, setTotalResults] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('relevance');
  const [trailerMovieId, setTrailerMovieId] = useState(null);

  const query = searchParams.get('q');
  const API_KEY = '9bc6fba667ba42ae077a9f0d581911ae'; // User's actual API key
  const BASE_URL = 'https://api.themoviedb.org/3';
  const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

  const fetchSearchResults = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${currentPage}&sort_by=${sortBy === 'relevance' ? 'popularity.desc' : sortBy}`
      );
      
      setMovies(response.data.results || []);
      setTotalResults(response.data.total_results || 0);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch search results');
      setLoading(false);
      console.error('Error fetching search results:', err);
    }
  }, [API_KEY, BASE_URL, currentPage, query, sortBy]);

  useEffect(() => {
    if (query) {
      fetchSearchResults();
    }
  }, [query, currentPage, sortBy, fetchSearchResults]);

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
    setCurrentPage(1);
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    window.scrollTo(0, 0);
  };

  const totalPages = Math.ceil(totalResults / 20);

  if (!query) {
    return (
      <div className="search-results">
        <div className="no-query">
          <h2>Search for Movies</h2>
          <p>Use the search bar above to find your favorite movies and TV shows.</p>
          <Link to="/" className="btn btn-primary">Back to Home</Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="search-results">
        <div className="search-header">
          <h2>Search Results for "{query}"</h2>
          <div className="search-stats">
            <span>Searching...</span>
          </div>
        </div>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Finding amazing content...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="search-results">
        <div className="error-container">
          <h2>Oops! Something went wrong</h2>
          <p>{error}</p>
          <button onClick={fetchSearchResults} className="btn btn-primary">Try Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="search-results">
      <div className="search-header">
        <h2>Search Results for "{query}"</h2>
        <div className="search-stats">
          <span>{totalResults.toLocaleString()} results found</span>
          <div className="search-controls">
            <label htmlFor="sort-select">Sort by:</label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={handleSortChange}
              className="sort-select"
            >
              <option value="relevance">Relevance</option>
              <option value="popularity.desc">Popularity</option>
              <option value="vote_average.desc">Rating</option>
              <option value="release_date.desc">Release Date</option>
            </select>
          </div>
        </div>
      </div>

      {movies.length === 0 ? (
        <div className="no-results">
          <h3>No movies found</h3>
          <p>Try adjusting your search terms or browse our popular content.</p>
          <Link to="/" className="btn btn-primary">Browse Movies</Link>
        </div>
      ) : (
        <>
          <div className="search-grid">
            {movies.map((movie) => (
              <Link 
                key={movie.id} 
                to={`/movie/${movie.id}`}
                className="search-movie-card"
              >
                <div className="search-poster">
                  <img
                    src={`${IMAGE_BASE_URL}/w300${movie.poster_path}`}
                    alt={movie.title}
                    className="search-poster-image"
                    loading="lazy"
                  />
                  <button
                    type="button"
                    className="search-play"
                    onClick={(e) => { e.preventDefault(); setTrailerMovieId(movie.id); }}
                    aria-label={`Play trailer for ${movie.title}`}
                  >
                    ▶
                  </button>
                  <div className="search-poster-overlay">
                    <div className="search-poster-info">
                      <h3 className="search-poster-title">{movie.title}</h3>
                      <div className="search-poster-meta">
                        <span className="search-poster-rating">
                          ⭐ {movie.vote_average?.toFixed(1) || 'N/A'}
                        </span>
                        <span className="search-poster-year">
                          {movie.release_date?.split('-')[0] || 'N/A'}
                        </span>
                      </div>
                      <p className="search-poster-overview">
                        {movie.overview?.substring(0, 100)}...
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pagination">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="pagination-btn"
              >
                ← Previous
              </button>
              
              <div className="pagination-pages">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }
                  
                  return (
                    <button
                      key={pageNum}
                      onClick={() => handlePageChange(pageNum)}
                      className={`pagination-page ${currentPage === pageNum ? 'active' : ''}`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>
              
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="pagination-btn"
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}
      <TrailerModal
        isOpen={!!trailerMovieId}
        onClose={() => setTrailerMovieId(null)}
        mediaType="movie"
        mediaId={trailerMovieId}
        apiKey={API_KEY}
      />
    </div>
  );
};

export default SearchResults;

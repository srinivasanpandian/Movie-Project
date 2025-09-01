import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import TrailerModal from './TrailerModal';
import { addToMyList, isInMyList, removeFromMyList } from './listStorage';
import './MovieDetail.css';

const TVDetail = () => {
  const { id } = useParams();
  const [tv, setTv] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);
  const [inList, setInList] = useState(false);

  const API_KEY = '9bc6fba667ba42ae077a9f0d581911ae';
  const BASE_URL = 'https://api.themoviedb.org/3';
  const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

  useEffect(() => {
    const run = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(`${BASE_URL}/tv/${id}?api_key=${API_KEY}&language=en-US`);
        setTv(data);
        setInList(isInMyList('tv', Number(id)));
      } catch {
        setError('Failed to fetch TV show details');
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [API_KEY, BASE_URL, id]);

  const toggleList = () => {
    if (!tv) return;
    if (inList) {
      removeFromMyList('tv', Number(id));
      setInList(false);
    } else {
      addToMyList({ mediaType: 'tv', id: Number(id), title: tv.name, poster_path: tv.poster_path });
      setInList(true);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading TV show...</p>
      </div>
    );
  }

  if (error || !tv) {
    return (
      <div className="error-container">
        <h2>Oops! Something went wrong</h2>
        <p>{error || 'TV show not found'}</p>
        <Link to="/tv" className="btn btn-primary">Back to TV Shows</Link>
      </div>
    );
  }

  const formatRuntime = (mins) => `${mins}m`;

  return (
    <div className="movie-detail">
      <div className="detail-hero">
        <div className="detail-background">
          <img src={`${IMAGE_BASE_URL}/original${tv.backdrop_path}`} alt={tv.name} className="detail-background-image" />
          <div className="detail-overlay"></div>
        </div>
        <div className="detail-content">
          <div className="detail-poster">
            <img src={`${IMAGE_BASE_URL}/w500${tv.poster_path}`} alt={tv.name} className="detail-poster-image" />
          </div>
          <div className="detail-info">
            <h1 className="detail-title">{tv.name}</h1>
            <div className="detail-meta">
              <span className="detail-rating">⭐ {tv.vote_average?.toFixed(1)}</span>
              <span className="detail-year">{tv.first_air_date?.split('-')[0]}</span>
              {tv.episode_run_time?.[0] && (
                <span className="detail-runtime">{formatRuntime(tv.episode_run_time[0])}</span>
              )}
              <span className="detail-status">{tv.status}</span>
            </div>
            <div className="detail-genres">
              {tv.genres?.map(g => (
                <span key={g.id} className="genre-tag">{g.name}</span>
              ))}
            </div>
            <p className="detail-overview">{tv.overview}</p>
            <div className="detail-buttons">
              <button className="btn btn-primary" onClick={() => setIsTrailerOpen(true)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                Play Trailer
              </button>
              <button className="btn btn-secondary" onClick={toggleList}>
                {inList ? 'Remove from List' : 'Add to List'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="back-button">
        <Link to="/tv" className="btn btn-secondary">← Back to TV Shows</Link>
      </div>

      <TrailerModal isOpen={isTrailerOpen} onClose={() => setIsTrailerOpen(false)} mediaType="tv" mediaId={id} apiKey={API_KEY} />
    </div>
  );
};

export default TVDetail;

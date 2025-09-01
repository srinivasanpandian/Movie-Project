import React, { useEffect, useState, useCallback } from 'react';
import './TrailerModal.css';

const TrailerModal = ({ isOpen, onClose, mediaType = 'movie', mediaId, apiKey }) => {
  const [videoKey, setVideoKey] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTrailer = useCallback(async () => {
    if (!isOpen || !mediaId || !apiKey) return;
    try {
      setLoading(true);
      setError(null);
      setVideoKey(null);
      const response = await fetch(`https://api.themoviedb.org/3/${mediaType}/${mediaId}/videos?api_key=${apiKey}&language=en-US`);
      const data = await response.json();

      const videos = Array.isArray(data.results) ? data.results : [];
      const prioritized =
        videos.find(v => v.site === 'YouTube' && v.type === 'Trailer' && v.official) ||
        videos.find(v => v.site === 'YouTube' && v.type === 'Trailer') ||
        videos.find(v => v.site === 'YouTube' && v.type === 'Teaser');

      if (prioritized && prioritized.key) {
        setVideoKey(prioritized.key);
      } else {
        setError('Trailer not available');
      }
    } catch (err) {
      setError('Failed to load trailer');
    } finally {
      setLoading(false);
    }
  }, [isOpen, mediaId, mediaType, apiKey]);

  useEffect(() => {
    fetchTrailer();
  }, [fetchTrailer]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="trailer-backdrop" onClick={onClose}>
      <div className="trailer-modal" onClick={(e) => e.stopPropagation()}>
        <button className="trailer-close" aria-label="Close" onClick={onClose}>✕</button>
        {loading && (
          <div className="trailer-loading">
            <div className="loading-spinner"></div>
            <p>Loading trailer...</p>
          </div>
        )}
        {!loading && error && (
          <div className="trailer-error">
            <p>{error}</p>
          </div>
        )}
        {!loading && !error && videoKey && (
          <div className="trailer-frame-wrapper">
            <iframe
              title="Trailer"
              className="trailer-frame"
              src={`https://www.youtube.com/embed/${videoKey}?autoplay=1&rel=0&controls=1`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default TrailerModal;

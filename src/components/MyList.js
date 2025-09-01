import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { readMyList, removeFromMyList } from './listStorage';
import TrailerModal from './TrailerModal';
import './SearchResults.css';

const MyList = () => {
  const [items, setItems] = useState([]);
  const [trailer, setTrailer] = useState(null);
  const API_KEY = '9bc6fba667ba42ae077a9f0d581911ae';
  const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

  useEffect(() => {
    setItems(readMyList());
  }, []);

  const handleRemove = (mediaType, id) => {
    const next = removeFromMyList(mediaType, id);
    setItems(next);
  };

  if (items.length === 0) {
    return (
      <div className="search-results">
        <div className="no-results">
          <h3>Your list is empty</h3>
          <p>Browse and add movies or TV shows to your list.</p>
          <Link to="/" className="btn btn-primary">Go to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="search-results">
      <div className="search-header">
        <h2>My List</h2>
        <div className="search-stats">
          <span>{items.length} saved {items.length === 1 ? 'item' : 'items'}</span>
        </div>
      </div>

      <div className="search-grid">
        {items.map((item) => (
          <div key={`${item.mediaType}-${item.id}`} className="search-movie-card">
            <div className="search-poster">
              <img
                src={`${IMAGE_BASE_URL}/w300${item.poster_path}`}
                alt={item.title || item.name}
                className="search-poster-image"
              />
              <button
                type="button"
                className="search-play"
                onClick={() => setTrailer({ mediaType: item.mediaType, id: item.id })}
                aria-label={`Play trailer for ${item.title || item.name}`}
              >
                ▶
              </button>
              <div className="search-poster-overlay">
                <div className="search-poster-info">
                  <h3 className="search-poster-title">{item.title || item.name}</h3>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <Link to={`/${item.mediaType}/${item.id}`} className="btn btn-secondary">Details</Link>
                    <button className="btn btn-primary" onClick={() => handleRemove(item.mediaType, item.id)}>Remove</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <TrailerModal
        isOpen={!!trailer}
        onClose={() => setTrailer(null)}
        mediaType={trailer?.mediaType}
        mediaId={trailer?.id}
        apiKey={API_KEY}
      />
    </div>
  );
};

export default MyList;

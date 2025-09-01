import React from 'react';
import MovieRow from './MovieRow';
import './Home.css';

const TVShows = () => {
  const API_KEY = '9bc6fba667ba42ae077a9f0d581911ae';
  const BASE_URL = 'https://api.themoviedb.org/3';
  const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

  return (
    <div className="home">
      <div className="movie-rows">
        <MovieRow
          title="Trending TV"
          fetchUrl={`${BASE_URL}/trending/tv/week?api_key=${API_KEY}&language=en-US`}
          imageBaseUrl={IMAGE_BASE_URL}
          apiKey={API_KEY}
          mediaType="tv"
        />
        <MovieRow
          title="Popular TV"
          fetchUrl={`${BASE_URL}/tv/popular?api_key=${API_KEY}&language=en-US&page=1`}
          imageBaseUrl={IMAGE_BASE_URL}
          apiKey={API_KEY}
          mediaType="tv"
        />
        <MovieRow
          title="Top Rated TV"
          fetchUrl={`${BASE_URL}/tv/top_rated?api_key=${API_KEY}&language=en-US&page=1`}
          imageBaseUrl={IMAGE_BASE_URL}
          apiKey={API_KEY}
          mediaType="tv"
        />
        <MovieRow
          title="On The Air"
          fetchUrl={`${BASE_URL}/tv/on_the_air?api_key=${API_KEY}&language=en-US&page=1`}
          imageBaseUrl={IMAGE_BASE_URL}
          apiKey={API_KEY}
          mediaType="tv"
        />
      </div>
    </div>
  );
};

export default TVShows;

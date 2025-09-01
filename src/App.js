import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import MovieDetail from './components/MovieDetail';
import SearchResults from './components/SearchResults';
import TVShows from './components/TVShows';
import TVDetail from './components/TVDetail';
import MyList from './components/MyList';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movie/:id" element={<MovieDetail />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/tv" element={<TVShows />} />
            <Route path="/tv/:id" element={<TVDetail />} />
            <Route path="/my-list" element={<MyList />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

import React, { useState } from 'react';
import { Search as SearchIcon } from 'lucide-react';
import { useMusic } from '../context/MusicContext';
import PlaylistCard from '../components/Playlist/PlaylistCard';
import TrackList from '../components/Track/TrackList';
import './Search.css';

const Search = () => {
  const { searchQuery, searchResults, search } = useMusic();
  const [inputValue, setInputValue] = useState(searchQuery);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    search(value);
  };

  const genres = [
    { name: 'Pop', color: '#8400e7', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop' },
    { name: 'Hip-Hop', color: '#ba5d07', image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop' },
    { name: 'Rock', color: '#8d67ab', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=300&fit=crop' },
    { name: 'Latin', color: '#e8115b', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop' },
    { name: 'R&B', color: '#dc148c', image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=300&h=300&fit=crop' },
    { name: 'Indie', color: '#006450', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop' },
    { name: 'Electronic', color: '#1e3264', image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop' },
    { name: 'Country', color: '#bc5900', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=300&fit=crop' },
  ];

  return (
    <div className="search-page">
      <div className="search-header">
        <div className="search-input-container">
          <SearchIcon className="search-icon" size={20} />
          <input
            type="text"
            placeholder="What do you want to listen to?"
            value={inputValue}
            onChange={handleInputChange}
            className="search-input"
            autoFocus
          />
        </div>
      </div>

      {!searchQuery ? (
        <>
          <section className="browse-section">
            <h2>Browse all</h2>
            <div className="genre-grid">
              {genres.map((genre, index) => (
                <div 
                  key={index} 
                  className="genre-card"
                  style={{ backgroundColor: genre.color }}
                >
                  <h3>{genre.name}</h3>
                  <img src={genre.image} alt={genre.name} />
                </div>
              ))}
            </div>
          </section>
        </>
      ) : (
        <div className="search-results">
          {searchResults.tracks && searchResults.tracks.length > 0 && (
            <section className="results-section">
              <h2>Songs</h2>
              <TrackList 
                tracks={searchResults.tracks.slice(0, 4)} 
                showHeader={false}
                showImage={true}
              />
              {searchResults.tracks.length > 4 && (
                <button className="show-all-button">
                  Show all songs
                </button>
              )}
            </section>
          )}

          {searchResults.playlists && searchResults.playlists.length > 0 && (
            <section className="results-section">
              <h2>Playlists</h2>
              <div className="playlist-grid">
                {searchResults.playlists.map(playlist => (
                  <PlaylistCard key={playlist.id} playlist={playlist} />
                ))}
              </div>
            </section>
          )}

          {searchResults.tracks && searchResults.tracks.length === 0 && 
           searchResults.playlists && searchResults.playlists.length === 0 && (
            <div className="no-results">
              <h2>No results found for "{searchQuery}"</h2>
              <p>Please make sure your words are spelled correctly or use less or different keywords.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Search;

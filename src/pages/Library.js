import React, { useState } from 'react';
import { Search, Grid, List, Plus } from 'lucide-react';
import { useMusic } from '../context/MusicContext';
import PlaylistCard from '../components/Playlist/PlaylistCard';
import './Library.css';

const Library = () => {
  const { playlists } = useMusic();
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [filter, setFilter] = useState('all'); // 'all', 'playlists', 'artists', 'albums'

  const filters = [
    { key: 'all', label: 'All' },
    { key: 'playlists', label: 'Playlists' },
    { key: 'artists', label: 'Artists' },
    { key: 'albums', label: 'Albums' }
  ];

  return (
    <div className="library">
      <div className="library-header">
        <div className="library-title">
          <h1>Your Library</h1>
          <button className="create-button" title="Create playlist or folder">
            <Plus size={20} />
          </button>
        </div>
        
        <div className="library-controls">
          <div className="filter-buttons">
            {filters.map(filterOption => (
              <button
                key={filterOption.key}
                className={`filter-button ${filter === filterOption.key ? 'active' : ''}`}
                onClick={() => setFilter(filterOption.key)}
              >
                {filterOption.label}
              </button>
            ))}
          </div>
          
          <div className="view-controls">
            <div className="search-library">
              <Search size={16} />
            </div>
            <div className="view-mode-buttons">
              <button
                className={`view-button ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
                title="List view"
              >
                <List size={16} />
              </button>
              <button
                className={`view-button ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
                title="Grid view"
              >
                <Grid size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="library-content">
        {filter === 'all' || filter === 'playlists' ? (
          <div className={`playlists-container ${viewMode}`}>
            {viewMode === 'grid' ? (
              <div className="playlist-grid">
                {playlists.map(playlist => (
                  <PlaylistCard key={playlist.id} playlist={playlist} />
                ))}
              </div>
            ) : (
              <div className="playlist-list">
                {playlists.map(playlist => (
                  <div key={playlist.id} className="playlist-list-item">
                    <img 
                      src={playlist.image} 
                      alt={playlist.name}
                      className="playlist-list-image"
                    />
                    <div className="playlist-list-info">
                      <div className="playlist-list-name">{playlist.name}</div>
                      <div className="playlist-list-meta">
                        Playlist • {playlist.totalTracks} songs
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="empty-state">
            <h3>Nothing to see here</h3>
            <p>Filter by {filter} to see your content.</p>
          </div>
        )}

        {playlists.length === 0 && (
          <div className="empty-library">
            <h3>Create your first playlist</h3>
            <p>It's easy, we'll help you</p>
            <button className="create-playlist-button">Create playlist</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Library;

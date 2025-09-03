import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, Library, Plus, Heart } from 'lucide-react';
import { useMusic } from '../../context/MusicContext';
import './Sidebar.css';

const Sidebar = () => {
  const location = useLocation();
  const { playlists } = useMusic();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="spotify-logo">
          <span className="logo-icon">♪</span>
          <span className="logo-text">Spotify Clone</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <ul>
          <li>
            <Link 
              to="/" 
              className={`nav-link ${isActive('/') ? 'active' : ''}`}
            >
              <Home size={24} />
              <span>Home</span>
            </Link>
          </li>
          <li>
            <Link 
              to="/search" 
              className={`nav-link ${isActive('/search') ? 'active' : ''}`}
            >
              <Search size={24} />
              <span>Search</span>
            </Link>
          </li>
          <li>
            <Link 
              to="/library" 
              className={`nav-link ${isActive('/library') ? 'active' : ''}`}
            >
              <Library size={24} />
              <span>Your Library</span>
            </Link>
          </li>
        </ul>
      </nav>

      <div className="sidebar-divider"></div>

      <nav className="sidebar-nav">
        <ul>
          <li>
            <Link 
              to="/create-playlist" 
              className="nav-link"
            >
              <Plus size={24} />
              <span>Create Playlist</span>
            </Link>
          </li>
          <li>
            <Link 
              to="/liked" 
              className="nav-link liked-songs"
            >
              <Heart size={24} fill="currentColor" />
              <span>Liked Songs</span>
            </Link>
          </li>
        </ul>
      </nav>

      <div className="sidebar-divider"></div>

      <div className="playlists-section">
        <div className="playlists-list">
          {playlists.map(playlist => (
            <Link 
              key={playlist.id}
              to={`/playlist/${playlist.id}`}
              className="playlist-link"
            >
              {playlist.name}
            </Link>
          ))}
        </div>
      </div>

      <div className="sidebar-footer">
        <div className="install-app">
          <div className="install-icon">↓</div>
          <span>Install App</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

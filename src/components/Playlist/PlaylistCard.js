import React from 'react';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import { useMusic } from '../../context/MusicContext';
import './PlaylistCard.css';

const PlaylistCard = ({ playlist }) => {
  const { playTrack } = useMusic();

  const handlePlayClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (playlist.tracks && playlist.tracks.length > 0) {
      playTrack(playlist.tracks[0], playlist);
    }
  };

  return (
    <Link to={`/playlist/${playlist.id}`} className="playlist-card">
      <div className="playlist-image-container">
        <img 
          src={playlist.image} 
          alt={playlist.name}
          className="playlist-image"
        />
        <button 
          className="play-button"
          onClick={handlePlayClick}
          title={`Play ${playlist.name}`}
        >
          <Play size={24} />
        </button>
      </div>
      
      <div className="playlist-info">
        <h3 className="playlist-name">{playlist.name}</h3>
        <p className="playlist-description">{playlist.description}</p>
      </div>
    </Link>
  );
};

export default PlaylistCard;

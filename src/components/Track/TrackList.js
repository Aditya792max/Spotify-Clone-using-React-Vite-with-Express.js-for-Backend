import React from 'react';
import { Play, Heart, MoreHorizontal } from 'lucide-react';
import { useMusic } from '../../context/MusicContext';
import './TrackList.css';

const TrackList = ({ tracks, playlist, showHeader = true, showImage = true }) => {
  const { currentTrack, isPlaying, playTrack } = useMusic();

  const handleTrackClick = (track) => {
    playTrack(track, playlist);
  };

  const isCurrentTrack = (track) => {
    return currentTrack && currentTrack.id === track.id;
  };

  return (
    <div className="track-list">
      {showHeader && (
        <div className="track-list-header">
          <div className="header-index">#</div>
          <div className="header-title">TITLE</div>
          <div className="header-album">ALBUM</div>
          <div className="header-duration">🕒</div>
        </div>
      )}
      
      <div className="tracks">
        {tracks.map((track, index) => (
          <div 
            key={track.id} 
            className={`track-item ${isCurrentTrack(track) ? 'active' : ''}`}
            onDoubleClick={() => handleTrackClick(track)}
          >
            <div className="track-index">
              {isCurrentTrack(track) && isPlaying ? (
                <div className="playing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              ) : (
                <div className="track-number">
                  <span className="number">{index + 1}</span>
                  <button 
                    className="play-button"
                    onClick={() => handleTrackClick(track)}
                  >
                    <Play size={16} />
                  </button>
                </div>
              )}
            </div>

            <div className="track-info">
              {showImage && (
                <img 
                  src={track.image} 
                  alt={track.title}
                  className="track-image"
                />
              )}
              <div className="track-details">
                <div className="track-title">{track.title}</div>
                <div className="track-artist">{track.artist}</div>
              </div>
            </div>

            <div className="track-album">
              {track.album}
            </div>

            <div className="track-actions">
              <button className="track-action">
                <Heart size={16} />
              </button>
              <span className="track-duration">{track.duration}</span>
              <button className="track-action">
                <MoreHorizontal size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrackList;

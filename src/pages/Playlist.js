import React from 'react';
import { useParams } from 'react-router-dom';
import { Play, Heart, MoreHorizontal } from 'lucide-react';
import { useMusic } from '../context/MusicContext';
import TrackList from '../components/Track/TrackList';
import './Playlist.css';

const Playlist = () => {
  const { id } = useParams();
  const { playlists, playTrack } = useMusic();
  
  const playlist = playlists.find(p => p.id === parseInt(id));

  if (!playlist) {
    return (
      <div className="playlist-not-found">
        <h2>Playlist not found</h2>
        <p>The playlist you're looking for doesn't exist.</p>
      </div>
    );
  }

  const handlePlayPlaylist = () => {
    if (playlist.tracks && playlist.tracks.length > 0) {
      playTrack(playlist.tracks[0], playlist);
    }
  };

  return (
    <div className="playlist-page">
      <div className="playlist-hero">
        <div className="playlist-image">
          <img src={playlist.image} alt={playlist.name} />
        </div>
        
        <div className="playlist-info">
          <span className="playlist-type">Playlist</span>
          <h1 className="playlist-title">{playlist.name}</h1>
          <p className="playlist-description">{playlist.description}</p>
          
          <div className="playlist-meta">
            <span className="playlist-owner">Spotify</span>
            <span className="playlist-stats">
              • {playlist.totalTracks} songs, about 2 hr
            </span>
          </div>
        </div>
      </div>

      <div className="playlist-actions">
        <button 
          className="play-button-large"
          onClick={handlePlayPlaylist}
          title="Play"
        >
          <Play size={24} />
        </button>
        
        <button className="action-button" title="Add to Liked Songs">
          <Heart size={24} />
        </button>
        
        <button className="action-button" title="More options">
          <MoreHorizontal size={24} />
        </button>
      </div>

      <div className="playlist-tracks">
        <TrackList 
          tracks={playlist.tracks} 
          playlist={playlist}
          showHeader={true}
          showImage={false}
        />
      </div>
    </div>
  );
};

export default Playlist;

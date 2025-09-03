import React from 'react';
import { useMusic } from '../context/MusicContext';
import PlaylistCard from '../components/Playlist/PlaylistCard';
import TrackList from '../components/Track/TrackList';
import './Home.css';

const Home = () => {
  const { playlists, tracks } = useMusic();
  
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const recentlyPlayed = playlists.slice(0, 6);
  const popularTracks = tracks.slice(0, 5);

  return (
    <div className="home">
      <div className="greeting">
        <h1>{getGreeting()}</h1>
      </div>

      <div className="recently-played">
        <div className="quick-play-grid">
          {recentlyPlayed.map(playlist => (
            <div key={playlist.id} className="quick-play-card">
              <img 
                src={playlist.image} 
                alt={playlist.name}
                className="quick-play-image"
              />
              <span className="quick-play-name">{playlist.name}</span>
            </div>
          ))}
        </div>
      </div>

      <section className="home-section">
        <div className="section-header">
          <h2>Made for you</h2>
          <button className="show-all-button">Show all</button>
        </div>
        <div className="playlist-grid">
          {playlists.slice(0, 4).map(playlist => (
            <PlaylistCard key={playlist.id} playlist={playlist} />
          ))}
        </div>
      </section>

      <section className="home-section">
        <div className="section-header">
          <h2>Popular tracks</h2>
        </div>
        <div className="popular-tracks">
          <TrackList 
            tracks={popularTracks} 
            showHeader={false}
            showImage={true}
          />
        </div>
      </section>

      <section className="home-section">
        <div className="section-header">
          <h2>Recently played</h2>
          <button className="show-all-button">Show all</button>
        </div>
        <div className="playlist-grid">
          {playlists.slice(1, 5).map(playlist => (
            <PlaylistCard key={playlist.id} playlist={playlist} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;

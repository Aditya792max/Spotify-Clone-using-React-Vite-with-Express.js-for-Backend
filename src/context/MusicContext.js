import React, { createContext, useContext, useReducer, useRef } from 'react';
import { mockTracks, mockPlaylists } from '../data/mockData';

const MusicContext = createContext();

const initialState = {
  currentTrack: null,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 0.7,
  tracks: mockTracks,
  playlists: mockPlaylists,
  currentPlaylist: null,
  shuffle: false,
  repeat: 'none', // 'none', 'track', 'playlist'
  searchQuery: '',
  searchResults: [],
};

const musicReducer = (state, action) => {
  switch (action.type) {
    case 'SET_CURRENT_TRACK':
      return {
        ...state,
        currentTrack: action.payload,
        isPlaying: true,
      };
    case 'TOGGLE_PLAY_PAUSE':
      return {
        ...state,
        isPlaying: !state.isPlaying,
      };
    case 'SET_PLAYING':
      return {
        ...state,
        isPlaying: action.payload,
      };
    case 'SET_CURRENT_TIME':
      return {
        ...state,
        currentTime: action.payload,
      };
    case 'SET_DURATION':
      return {
        ...state,
        duration: action.payload,
      };
    case 'SET_VOLUME':
      return {
        ...state,
        volume: action.payload,
      };
    case 'SET_CURRENT_PLAYLIST':
      return {
        ...state,
        currentPlaylist: action.payload,
      };
    case 'TOGGLE_SHUFFLE':
      return {
        ...state,
        shuffle: !state.shuffle,
      };
    case 'SET_REPEAT':
      const repeatModes = ['none', 'playlist', 'track'];
      const currentIndex = repeatModes.indexOf(state.repeat);
      const nextRepeatIndex = (currentIndex + 1) % repeatModes.length;
      return {
        ...state,
        repeat: repeatModes[nextRepeatIndex],
      };
    case 'SET_SEARCH_QUERY':
      return {
        ...state,
        searchQuery: action.payload,
      };
    case 'SET_SEARCH_RESULTS':
      return {
        ...state,
        searchResults: action.payload,
      };
    case 'NEXT_TRACK':
      if (!state.currentPlaylist) return state;
      const nextCurrentIndex = state.currentPlaylist.tracks.findIndex(
        track => track.id === state.currentTrack?.id
      );
      let nextIndex;
      if (state.shuffle) {
        nextIndex = Math.floor(Math.random() * state.currentPlaylist.tracks.length);
      } else {
        nextIndex = (nextCurrentIndex + 1) % state.currentPlaylist.tracks.length;
      }
      return {
        ...state,
        currentTrack: state.currentPlaylist.tracks[nextIndex],
      };
    case 'PREVIOUS_TRACK':
      if (!state.currentPlaylist) return state;
      const prevCurrentIndex = state.currentPlaylist.tracks.findIndex(
        track => track.id === state.currentTrack?.id
      );
      const prevIndex = prevCurrentIndex === 0 
        ? state.currentPlaylist.tracks.length - 1 
        : prevCurrentIndex - 1;
      return {
        ...state,
        currentTrack: state.currentPlaylist.tracks[prevIndex],
      };
    default:
      return state;
  }
};

export const MusicProvider = ({ children }) => {
  const [state, dispatch] = useReducer(musicReducer, initialState);
  const audioRef = useRef(null);

  const playTrack = (track, playlist = null) => {
    dispatch({ type: 'SET_CURRENT_TRACK', payload: track });
    if (playlist) {
      dispatch({ type: 'SET_CURRENT_PLAYLIST', payload: playlist });
    }
  };

  const togglePlayPause = () => {
    dispatch({ type: 'TOGGLE_PLAY_PAUSE' });
  };

  const nextTrack = () => {
    dispatch({ type: 'NEXT_TRACK' });
  };

  const previousTrack = () => {
    dispatch({ type: 'PREVIOUS_TRACK' });
  };

  const setCurrentTime = (time) => {
    dispatch({ type: 'SET_CURRENT_TIME', payload: time });
  };

  const setDuration = (duration) => {
    dispatch({ type: 'SET_DURATION', payload: duration });
  };

  const setVolume = (volume) => {
    dispatch({ type: 'SET_VOLUME', payload: volume });
  };

  const toggleShuffle = () => {
    dispatch({ type: 'TOGGLE_SHUFFLE' });
  };

  const toggleRepeat = () => {
    dispatch({ type: 'SET_REPEAT' });
  };

  const search = (query) => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
    if (query.trim() === '') {
      dispatch({ type: 'SET_SEARCH_RESULTS', payload: [] });
      return;
    }

    const filteredTracks = state.tracks.filter(track =>
      track.title.toLowerCase().includes(query.toLowerCase()) ||
      track.artist.toLowerCase().includes(query.toLowerCase()) ||
      track.album.toLowerCase().includes(query.toLowerCase())
    );

    const filteredPlaylists = state.playlists.filter(playlist =>
      playlist.name.toLowerCase().includes(query.toLowerCase()) ||
      playlist.description.toLowerCase().includes(query.toLowerCase())
    );

    dispatch({ 
      type: 'SET_SEARCH_RESULTS', 
      payload: {
        tracks: filteredTracks,
        playlists: filteredPlaylists
      }
    });
  };

  const value = {
    ...state,
    audioRef,
    playTrack,
    togglePlayPause,
    nextTrack,
    previousTrack,
    setCurrentTime,
    setDuration,
    setVolume,
    toggleShuffle,
    toggleRepeat,
    search,
  };

  return (
    <MusicContext.Provider value={value}>
      {children}
    </MusicContext.Provider>
  );
};

export const useMusic = () => {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error('useMusic must be used within a MusicProvider');
  }
  return context;
};

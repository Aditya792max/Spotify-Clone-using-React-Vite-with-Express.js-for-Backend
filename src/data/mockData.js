export const mockTracks = [
  {
    id: 1,
    title: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    duration: "3:20",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: 2,
    title: "Watermelon Sugar",
    artist: "Harry Styles",
    album: "Fine Line",
    duration: "2:54",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: 3,
    title: "Levitating",
    artist: "Dua Lipa",
    album: "Future Nostalgia",
    duration: "3:23",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=300&fit=crop",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  },
  {
    id: 4,
    title: "Good 4 U",
    artist: "Olivia Rodrigo",
    album: "SOUR",
    duration: "2:58",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
  },
  {
    id: 5,
    title: "Stay",
    artist: "The Kid LAROI, Justin Bieber",
    album: "Stay",
    duration: "2:21",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=300&h=300&fit=crop",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
  },
  {
    id: 6,
    title: "Industry Baby",
    artist: "Lil Nas X, Jack Harlow",
    album: "MONTERO",
    duration: "3:32",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
  },
  {
    id: 7,
    title: "Peaches",
    artist: "Justin Bieber ft. Daniel Caesar, Giveon",
    album: "Justice",
    duration: "3:18",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3"
  },
  {
    id: 8,
    title: "Bad Habits",
    artist: "Ed Sheeran",
    album: "Bad Habits",
    duration: "3:51",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=300&fit=crop",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
  }
];

export const mockPlaylists = [
  {
    id: 1,
    name: "Today's Top Hits",
    description: "The hottest tracks right now",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    tracks: mockTracks.slice(0, 4),
    totalTracks: 50
  },
  {
    id: 2,
    name: "Chill Vibes",
    description: "Relax and unwind with these mellow tracks",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop",
    tracks: mockTracks.slice(2, 6),
    totalTracks: 32
  },
  {
    id: 3,
    name: "Workout Mix",
    description: "Get pumped with these high-energy songs",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=300&fit=crop",
    tracks: mockTracks.slice(1, 5),
    totalTracks: 28
  },
  {
    id: 4,
    name: "Pop Hits",
    description: "The biggest pop songs of the year",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop",
    tracks: mockTracks.slice(3, 7),
    totalTracks: 45
  }
];

export const mockArtists = [
  {
    id: 1,
    name: "The Weeknd",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    followers: "85,123,456"
  },
  {
    id: 2,
    name: "Harry Styles",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop",
    followers: "72,456,789"
  },
  {
    id: 3,
    name: "Dua Lipa",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=300&fit=crop",
    followers: "68,234,567"
  }
];

export const mockAlbums = [
  {
    id: 1,
    title: "After Hours",
    artist: "The Weeknd",
    year: 2020,
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    tracks: mockTracks.slice(0, 3)
  },
  {
    id: 2,
    title: "Fine Line",
    artist: "Harry Styles",
    year: 2019,
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop",
    tracks: mockTracks.slice(1, 4)
  },
  {
    id: 3,
    title: "Future Nostalgia",
    artist: "Dua Lipa",
    year: 2020,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=300&fit=crop",
    tracks: mockTracks.slice(2, 5)
  }
];

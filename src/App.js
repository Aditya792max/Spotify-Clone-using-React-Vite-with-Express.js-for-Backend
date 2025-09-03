import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MusicProvider } from './context/MusicContext';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import Search from './pages/Search';
import Library from './pages/Library';
import Playlist from './pages/Playlist';
import './App.css';

function App() {
  return (
    <MusicProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={
              <Layout>
                <Home />
              </Layout>
            } />
            <Route path="/search" element={
              <Layout headerTitle="Search">
                <Search />
              </Layout>
            } />
            <Route path="/library" element={
              <Layout headerTitle="Your Library">
                <Library />
              </Layout>
            } />
            <Route path="/playlist/:id" element={
              <Layout>
                <Playlist />
              </Layout>
            } />
          </Routes>
        </div>
      </Router>
    </MusicProvider>
  );
}

export default App;

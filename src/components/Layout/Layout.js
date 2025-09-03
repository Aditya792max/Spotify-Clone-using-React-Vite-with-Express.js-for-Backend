import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import MusicPlayer from '../Player/MusicPlayer';
import './Layout.css';

const Layout = ({ children, headerTitle, showNavigation = true }) => {
  return (
    <div className="layout">
      <Sidebar />
      <div className="main-content">
        <Header title={headerTitle} showNavigation={showNavigation} />
        <main className="content">
          {children}
        </main>
      </div>
      <MusicPlayer />
    </div>
  );
};

export default Layout;

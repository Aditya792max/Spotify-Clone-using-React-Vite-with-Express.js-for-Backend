import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, User } from 'lucide-react';
import './Header.css';

const Header = ({ title = '', showNavigation = true }) => {
  const navigate = useNavigate();

  const handleBackClick = () => {
    navigate(-1);
  };

  const handleForwardClick = () => {
    navigate(1);
  };

  return (
    <header className="header">
      {showNavigation && (
        <div className="nav-buttons">
          <button 
            className="nav-button" 
            onClick={handleBackClick}
            title="Go back"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            className="nav-button" 
            onClick={handleForwardClick}
            title="Go forward"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}

      {title && (
        <div className="header-title">
          <h1>{title}</h1>
        </div>
      )}

      <div className="header-actions">
        <button className="upgrade-button">
          Upgrade
        </button>
        <div className="user-menu">
          <button className="user-button">
            <User size={20} />
            <span>User</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;

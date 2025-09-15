import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectTheme, selectSidebarOpen, toggleSidebar, toggleTheme } from './store/slices/uiSlice';
import { selectIsAuthenticated, logout } from './store/slices/authSlice';
import LoginForm from './components/LoginForm';
import UserProfile from './components/UserProfile';
import PostsList from './components/PostsList';
import Sidebar from './components/Sidebar';
import './App.css';

function App() {
  const dispatch = useDispatch();
  const theme = useSelector(selectTheme);
  const sidebarOpen = useSelector(selectSidebarOpen);
  const isAuthenticated = useSelector(selectIsAuthenticated);

  const handleToggleSidebar = () => {
    dispatch(toggleSidebar());
  };

  const handleToggleTheme = () => {
    dispatch(toggleTheme());
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className={`app ${theme}`}>
      <header className="app-header">
        <button onClick={handleToggleSidebar} className="menu-button">
          ☰
        </button>
        <h1>Redux Toolkit Demo</h1>
        <div className="header-actions">
          <button onClick={handleToggleTheme} className="theme-button">
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          {isAuthenticated && (
            <button onClick={handleLogout} className="logout-button">
              Logout
            </button>
          )}
        </div>
      </header>

      <div className="app-content">
        <Sidebar isOpen={sidebarOpen} />
        
        <main className="main-content">
          {!isAuthenticated ? (
            <LoginForm />
          ) : (
            <div>
              <UserProfile />
              <PostsList />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;

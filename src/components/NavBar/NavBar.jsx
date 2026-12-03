import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ThemeContext } from '../../context/ThemeContext';
import { AuthContext } from '../../context/AuthContext';
import styles from './NavBar.module.css';

export default function NavBar() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav
      className={`${styles.navbar} ${styles[theme]}`}
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 2rem',
      }}
    >
      <Link
        to="/"
        className={styles.logo}
        style={{
          color: '#ffffff',
          fontWeight: 'bold',
          fontSize: '1.25rem',
          textDecoration: 'none',
        }}
      >
        DevPulse
      </Link>

      <div
        className={styles.links}
        style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}
      >
        <Link to="/" style={{ color: '#e2e8f0', textDecoration: 'none' }}>
          Home
        </Link>
        <Link to="/posts" style={{ color: '#e2e8f0', textDecoration: 'none' }}>
          Blog
        </Link>
        <Link to="/contact" style={{ color: '#e2e8f0', textDecoration: 'none' }}>
          Contact
        </Link>

        {user ? (
          <>
            <span style={{ color: '#93c5fd', fontWeight: '500' }}>
              Hi, {user.username}
            </span>
            <button onClick={handleLogout} className={styles.themeBtn}>
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            style={{
              color: '#ffffff',
              fontWeight: '600',
              textDecoration: 'none',
            }}
          >
            Login
          </Link>
        )}

        <button onClick={toggleTheme} className={styles.themeBtn}>
          {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
        </button>
      </div>
    </nav>
  );
}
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
    <nav className={`${styles.navbar} ${styles[theme]}`}>
      <Link to="/" className={styles.logo}>
        DevPulse
      </Link>

      <div className={styles.links}>
        <Link to="/">Home</Link>
        <Link to="/posts">Blog</Link>
        <Link to="/contact">Contact</Link>

        {user ? (
          <>
            <span>Hi, {user.username}</span>
            <button onClick={handleLogout} className={styles.themeBtn}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}

        <button onClick={toggleTheme} className={styles.themeBtn}>
          {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
        </button>
      </div>
    </nav>
  );
}
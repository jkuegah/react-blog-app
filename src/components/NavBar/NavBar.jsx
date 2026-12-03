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
        <Link to="/posts" style
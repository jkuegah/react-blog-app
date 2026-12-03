import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import { AuthContext } from '../context/AuthContext';
import styles from './HomePage.module.css';

export default function HomePage() {
  const { theme } = useContext(ThemeContext);
  const { user } = useContext(AuthContext);

  return (
    <div>
      <section className={styles.hero}>
        <h1 style={{ color: theme === 'dark' ? '#ffffff' : '#1e293b' }}>
          Welcome to DevPulse Blog
        </h1>
        <p style={{ color: theme === 'dark' ? '#cbd5e1' : '#334155' }}>
          Discover articles from developers around the world, explore real-time
          discussions, and join the community to share your thoughts.
        </p>

        <div className={styles.buttons}>
          <Link to="/posts" className={styles.primaryBtn}>
            Explore Blog
          </Link>
          {!user ? (
            <Link to="/login" className={styles.secondaryBtn}>
              Login to Comment
            </Link>
          ) : (
            <Link to="/posts" className={styles.secondaryBtn}>
              Welcome back, {user.username}!
            </Link>
          )}
        </div>
      </section>

      <section className={styles.features}>
        <div className={`${styles.featureCard} ${styles[theme]}`}>
          <h3>Fresh Articles</h3>
          <p>Browse curated posts fetched dynamically with full author details.</p>
        </div>
        <div className={`${styles.featureCard} ${styles[theme]}`}>
          <h3>Community Comments</h3>
          <p>Sign in with your account to join the conversation on any post.</p>
        </div>
        <div className={`${styles.featureCard} ${styles[theme]}`}>
          <h3>Custom Reading Mode</h3>
          <p>Switch seamlessly between Light and Dark themes anytime.</p>
        </div>
      </section>
    </div>
  );
}
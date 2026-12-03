import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import styles from './BlogPostsPage.module.css';

export default function BlogPostsPage() {
  const { theme } = useContext(ThemeContext);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to load posts');
        }
        return res.json();
      })
      .then((data) => {
        setPosts(data.slice(0, 10));
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{ textAlign: 'center', padding: '2rem' }}>Loading blog posts...</p>;
  if (error) return <p style={{ textAlign: 'center', color: 'red', padding: '2rem' }}>{error}</p>;

  return (
    <div className={styles.container}>
      <h2
        style={{
          textAlign: 'center',
          marginBottom: '1.5rem',
          color: theme === 'light' ? '#1e293b' : '#ffffff',
        }}
      >
        Latest Blog Posts
      </h2>
      <div className={styles.grid}>
        {posts.map((post) => (
          <article key={post.id} className={`${styles.card} ${styles[theme]}`}>
            <h3>{post.title}</h3>
            <p>{post.body.substring(0, 100)}...</p>
            <Link to={`/post/${post.id}`} className={styles.readMore}>
              Read Full Post →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
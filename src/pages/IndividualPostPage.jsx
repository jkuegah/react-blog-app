import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import { AuthContext } from '../context/AuthContext';
import styles from './IndividualPostPage.module.css';

export default function IndividualPostPage() {
  const { id } = useParams();
  const { theme } = useContext(ThemeContext);
  const { user } = useContext(AuthContext);

  const [post, setPost] = useState(null);
  const [author, setAuthor] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [commentText, setCommentText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    setLoading(true);
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Post not found');
        return res.json();
      })
      .then((postData) => {
        setPost(postData);
        return fetch(`https://jsonplaceholder.typicode.com/users/${postData.userId}`);
      })
      .then((res) => res.json())
      .then((userData) => setAuthor(userData))
      .catch((err) => setError(err.message));

    fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`)
      .then((res) => res.json())
      .then((commentData) => {
        setComments(commentData);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const handleSubmitComment = (e) => {
    e.preventDefault();
    setFormError('');

    if (!commentText.trim()) {
      setFormError('Please write a comment before submitting.');
      return;
    }

    setSubmitting(true);

    const newCommentPayload = {
      postId: Number(id),
      name: user.username,
      body: commentText,
      email: `${user.username.toLowerCase()}@example.com`
    };

    fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newCommentPayload)
    })
      .then((res) => res.json())
      .then((savedComment) => {
        setComments([savedComment, ...comments]);
        setCommentText('');
        setSubmitting(false);
      })
      .catch(() => {
        setFormError('Failed to post comment. Try again.');
        setSubmitting(false);
      });
  };

  if (loading) return <p style={{ textAlign: 'center', padding: '2rem' }}>Loading post details...</p>;
  if (error) return <p style={{ textAlign: 'center', color: 'red', padding: '2rem' }}>{error}</p>;

  return (
    <div className={styles.container}>
      <Link to="/posts" className={styles.backLink}>← Back to All Posts</Link>

      {post && (
        <article className={`${styles.card} ${styles[theme]}`}>
          <h1>{post.title}</h1>
          <div className={styles.meta}>
            {author && (
              <span>
                By <strong>{author.name}</strong> ({author.email})
              </span>
            )}
          </div>
          <p className={styles.content}>{post.body}</p>
        </article>
      )}

      <section className={`${styles.commentSection} ${styles[theme]}`}>
        <h3>Comments ({comments.length})</h3>

        {/* Conditional Rendering: Only show comment form if logged in */}
        {user ? (
          <form onSubmit={handleSubmitComment} style={{ marginBottom: '2rem' }}>
            <p style={{ marginBottom: '0.5rem', fontSize: '0.9rem' }}>
              Commenting as <strong>{user.username}</strong>
            </p>
            {formError && <p style={{ color: 'red', fontSize: '0.9rem' }}>{formError}</p>}
            <div style={{ marginBottom: '0.75rem' }}>
              <textarea
                placeholder="Write a comment..."
                rows="3"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              style={{
                padding: '0.5rem 1.25rem',
                backgroundColor: '#2563eb',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              {submitting ? 'Posting...' : 'Submit Comment'}
            </button>
          </form>
        ) : (
          <div style={{ padding: '1rem', border: '1px dashed #888', borderRadius: '6px', marginBottom: '2rem' }}>
            <p>
              You must be logged in to leave a comment.{' '}
              <Link to="/login" style={{ color: '#2563eb', fontWeight: 'bold' }}>
                Log in here
              </Link>
              .
            </p>
          </div>
        )}

        <div className={styles.commentList}>
          {comments.length === 0 ? (
            <p className={styles.emptyComments}>No comments yet. Be the first to comment!</p>
          ) : (
            comments.map((c) => (
              <div key={c.id || Math.random()} className={styles.commentCard}>
                <strong>{c.name}</strong>
                <p>{c.body}</p>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
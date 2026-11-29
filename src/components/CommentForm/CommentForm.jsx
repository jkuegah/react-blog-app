import React, { useState } from 'react';
import styles from './CommentForm.module.css';

export default function CommentForm({ onAddComment }) {
  const [name, setName] = useState('');
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;

    onAddComment({
      id: Date.now(),
      author: name,
      text: text
    });

    setName('');
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.field}>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className={styles.input}
          required
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="comment">Comment</label>
        <textarea
          id="comment"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Leave a comment..."
          rows="3"
          className={styles.textarea}
          required
        />
      </div>
      <button type="submit" className={styles.submitBtn}>Submit Comment</button>
    </form>
  );
}

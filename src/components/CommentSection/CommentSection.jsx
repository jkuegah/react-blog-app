import React, { useState } from 'react';
import styles from './CommentSection.module.css';

export default function CommentSection({ initialComments }) {
  const [comments, setComments] = useState(initialComments);
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    const newComment = {
      id: Date.now(),
      author: 'Guest User',
      text: text
    };

    setComments([...comments, newComment]);
    setText('');
  };

  return (
    <section className={styles.container}>
      <h3>Comments</h3>
      
      <form onSubmit={handleSubmit} className={styles.form}>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Leave a comment..."
          rows="3"
          className={styles.input}
        />
        <button type="submit" className={styles.submitBtn}>Submit Comment</button>
      </form>

      <div className={styles.commentList}>
        {comments.map((comment) => (
          <div key={comment.id} className={styles.commentCard}>
            <strong>{comment.author}</strong>
            <p>{comment.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
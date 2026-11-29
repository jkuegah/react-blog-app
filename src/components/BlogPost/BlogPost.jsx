import React, { useState } from 'react';
import styles from './BlogPost.module.css';

export default function BlogPost({ post }) {
  const [likes, setLikes] = useState(0);

  return (
    <article className={styles.card}>
      <h1 className={styles.title}>{post.title}</h1>
      <div className={styles.meta}>
        <span>By <strong>{post.author}</strong></span> • <span>{post.date}</span>
      </div>
      <p className={styles.content}>{post.content}</p>
      
      <button className={styles.likeBtn} onClick={() => setLikes(likes + 1)}>
        ❤️ Like {likes > 0 && `(${likes})`}
      </button>
    </article>
  );
}
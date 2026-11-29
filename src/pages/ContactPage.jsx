import React, { useState, useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import styles from './ContactPage.module.css';

export default function ContactPage() {
  const { theme } = useContext(ThemeContext);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className={`${styles.card} ${styles[theme]}`}>
      <h2>Contact Us</h2>
      {submitted && <p className={styles.success}>Thank you! Your message has been received.</p>}
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.field}>
          <label>Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            className={styles.input}
          />
        </div>
        <div className={styles.field}>
          <label>Email</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            className={styles.input}
          />
        </div>
        <div className={styles.field}>
          <label>Message</label>
          <textarea
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            rows="4"
            required
            className={styles.textarea}
          />
        </div>
        <button type="submit" className={styles.submitBtn}>Send Message</button>
      </form>
    </div>
  );
}
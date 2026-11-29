import React, { useContext } from 'react';
import { ThemeContext } from '../../context/ThemeContext';
import styles from './Footer.module.css';

export default function Footer() {
  const { theme } = useContext(ThemeContext);

  return (
    <footer className={`${styles.footer} ${styles[theme]}`}>
      <p>© {new Date().getFullYear()} My Tech Blog. All rights reserved.</p>
    </footer>
  );
}
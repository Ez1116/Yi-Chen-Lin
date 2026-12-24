import { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { pages } from '../../data/pages';
import styles from './NavBar.module.css';

export default function NavBar() {
  const { targetPage, navigateTo } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <nav className={styles.navBar} aria-label="Main navigation">
        <div className={styles.navLinks}>
          {pages.map(({ id, label }) => (
            <button
              key={id}
              className={`${styles.navBtn} ${targetPage === id ? styles.active : ''}`}
              onClick={() => navigateTo(id)}
              aria-current={targetPage === id ? 'page' : undefined}
            >
              {label}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
}

import { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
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
          <button
            className={`${styles.navBtn} ${targetPage === 'home' ? styles.active : ''}`}
            onClick={() => navigateTo('home')}
            aria-current={targetPage === 'home' ? 'page' : undefined}
          >
            Home
          </button>
          <button
            className={`${styles.navBtn} ${targetPage === 'publications' ? styles.active : ''}`}
            onClick={() => navigateTo('publications')}
            aria-current={targetPage === 'publications' ? 'page' : undefined}
          >
            Publication
          </button>
          <button
            className={`${styles.navBtn} ${targetPage === 'activity' ? styles.active : ''}`}
            onClick={() => navigateTo('activity')}
            aria-current={targetPage === 'activity' ? 'page' : undefined}
          >
            Activity
          </button>
          <button
            className={`${styles.navBtn} ${targetPage === 'developer' ? styles.active : ''}`}
            onClick={() => navigateTo('developer')}
            aria-current={targetPage === 'developer' ? 'page' : undefined}
          >
            Resource
          </button>
        </div>
      </nav>
    </header>
  );
}

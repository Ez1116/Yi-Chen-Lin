import { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import styles from './NavBar.module.css';

export default function NavBar() {
  const { currentPage, navigateTo } = useApp();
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
            className={`${styles.navBtn} ${currentPage === 'home' ? styles.active : ''}`}
            onClick={() => navigateTo('home')}
            aria-current={currentPage === 'home' ? 'page' : undefined}
          >
            Home
          </button>
          <button
            className={`${styles.navBtn} ${currentPage === 'publications' ? styles.active : ''}`}
            onClick={() => navigateTo('publications')}
            aria-current={currentPage === 'publications' ? 'page' : undefined}
          >
            Publication
          </button>
          <button
            className={`${styles.navBtn} ${currentPage === 'activity' ? styles.active : ''}`}
            onClick={() => navigateTo('activity')}
            aria-current={currentPage === 'activity' ? 'page' : undefined}
          >
            Activity
          </button>
          <button
            className={`${styles.navBtn} ${currentPage === 'developer' ? styles.active : ''}`}
            onClick={() => navigateTo('developer')}
            aria-current={currentPage === 'developer' ? 'page' : undefined}
          >
            Resource
          </button>
        </div>
      </nav>
    </header>
  );
}

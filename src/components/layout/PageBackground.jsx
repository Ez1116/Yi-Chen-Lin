import { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import styles from './PageBackground.module.css';

const PAGES = ['home', 'publications', 'activity', 'developer'];

export default function PageBackground() {
  const { currentPage } = useApp();
  const [preloadAll, setPreloadAll] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Fetch the other pages' photos only after the first one has loaded.
  useEffect(() => {
    if (currentPage !== 'home') setPreloadAll(true);
  }, [currentPage]);

  useEffect(() => {
    const handleScroll = () =>
      setIsScrolled(window.scrollY > window.innerHeight * 0.25);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={styles.background} aria-hidden="true">
      {PAGES.map((page) => {
        const isActive = page === currentPage;
        return (
          <div
            key={page}
            className={`${styles.layer} ${styles[page]} ${isActive ? styles.active : ''}`}
          >
            {(isActive || preloadAll) && (
              <img
                className={styles.photo}
                srcSet={[1600, 2880, 3840]
                  .map((w) => `/backgrounds/${page}-${w}.webp ${w}w`)
                  .join(', ')}
                sizes="(max-width: 900px) 100vh, max(100vw, 150vh)"
                src={`/backgrounds/${page}-2880.webp`}
                alt=""
                onLoad={() => setPreloadAll(true)}
              />
            )}
            <div className={styles.overlay} />
          </div>
        );
      })}
      {/* Home only: dims the portrait once the timeline scrolls over it */}
      <div
        className={`${styles.scrollDim} ${
          currentPage === 'home' && isScrolled ? styles.dimmed : ''
        }`}
      />
    </div>
  );
}

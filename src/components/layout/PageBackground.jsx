import { useEffect, useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';
import styles from './PageBackground.module.css';

const PAGES = ['home', 'publications', 'activity', 'developer'];

export default function PageBackground() {
  const { currentPage, targetPage } = useApp();
  const [preloadAll, setPreloadAll] = useState(false);
  const dimRef = useRef(null);

  // Fetch the other pages' photos only after the first one has loaded.
  useEffect(() => {
    if (targetPage !== 'home') setPreloadAll(true);
  }, [targetPage]);

  // Home only: the portrait darkens in step with the scroll position.
  // While leaving Home the last value is kept, so the photo doesn't flash bright.
  useEffect(() => {
    if (targetPage !== 'home') return;
    const update = () => {
      const progress =
        currentPage === 'home' ? window.scrollY / (window.innerHeight * 0.7) : 0;
      dimRef.current.style.opacity = Math.min(Math.max(progress, 0), 1);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [currentPage, targetPage]);

  return (
    <div className={styles.background} aria-hidden="true">
      {PAGES.map((page) => {
        const isActive = page === targetPage;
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
            {page === 'home' && <div ref={dimRef} className={styles.scrollDim} />}
          </div>
        );
      })}
    </div>
  );
}

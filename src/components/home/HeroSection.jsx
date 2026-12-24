import { useState, useEffect, useRef } from 'react';
import TypingText from './TypingText';
import Timeline from './Timeline';
import styles from './HeroSection.module.css';

export default function HeroSection({ shouldAnimate }) {
  // phase 0: all hidden
  // phase 1: hero header (name + position) visible
  // phase 3: typing started
  // phase 4: email visible
  const [phase, setPhase] = useState(shouldAnimate ? 0 : 4);
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  useEffect(() => {
    if (!shouldAnimate) {
      clearTimers();
      setPhase(4);
      return;
    }

    setPhase(0);
    clearTimers();

    const t1 = setTimeout(() => setPhase(1), 300);
    const t3 = setTimeout(() => setPhase(3), 900);
    timersRef.current = [t1, t3];

    return () => clearTimers();
  }, [shouldAnimate]);

  const handleTypingComplete = () => {
    setPhase(4);
  };

  return (
    <div className={styles.heroSection}>
      <div className={`${styles.heroGrid} ${phase >= 1 ? styles.visible : ''}`}>
        <div className={styles.textCol}>
          <h1 className={styles.name}>Yi-Chen Lin (EZ)</h1>
          <p className={styles.position}>Ph.D. Candidate in Science Education</p>
          <p className={styles.institution}>National Taiwan Normal University</p>

          <TypingText
            isStarted={phase >= 3}
            isAnimating={shouldAnimate}
            onComplete={handleTypingComplete}
          />

          <div className={`${styles.bottomSection} ${phase >= 4 ? styles.visible : ''}`}>
            <a href="mailto:yichenlinez@gmail.com" className={styles.emailLink}>
              yichenlinez@gmail.com
            </a>
            <a
              href="https://orcid.org/0000-0002-7199-0393"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ORCID profile (opens in a new tab)"
              className={styles.iconLink}
            >
              <svg
                className={styles.icon}
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.025-5.325 5.025h-3.919V7.416zm1.444 1.303v7.444h2.297c3.272 0 4.022-2.484 4.022-3.722 0-2.016-1.284-3.722-4.097-3.722h-2.222z" />
              </svg>
              ORCID
            </a>
            <a
              href="https://www.instagram.com/ez.record_/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Foto on Instagram (opens in a new tab)"
              className={styles.iconLink}
            >
              <svg
                className={styles.icon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4.2" />
                <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" />
              </svg>
              Foto
            </a>
          </div>
        </div>
      </div>

      <Timeline />
    </div>
  );
}

import { useState, useEffect, useRef } from 'react';
import TypingText from './TypingText';
import Timeline from './Timeline';
import styles from './HeroSection.module.css';

export default function HeroSection({ shouldAnimate }) {
  // phase 0: all hidden
  // phase 1: hero header (name + position) visible
  // phase 3: typing started
  // phase 4: bottom section (email) + timeline visible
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
    const t = setTimeout(() => setPhase(4), 600);
    timersRef.current.push(t);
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
          </div>
        </div>
      </div>

      <Timeline isVisible={phase >= 4} />
    </div>
  );
}

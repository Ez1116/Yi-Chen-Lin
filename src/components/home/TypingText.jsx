import { useTypingAnimation } from '../../hooks/useTypingAnimation';
import styles from './TypingText.module.css';

const FULL_TEXT =
  'Science education researcher from Taiwan. I\u2019m interested in scientific inquiry, systems thinking, digital learning, and marine education.';

function AnimatedText({ isAnimating, onComplete }) {
  return useTypingAnimation(FULL_TEXT, isAnimating, onComplete);
}

export default function TypingText({ isStarted, isAnimating, onComplete }) {
  return (
    <div className={styles.typingContainer}>
      {/* Invisible full text reserves the space so the hero doesn't shift while typing */}
      <p className={`${styles.mainText} ${styles.placeholder}`} aria-hidden="true">
        {FULL_TEXT}
      </p>
      <p className={styles.mainText}>
        {isStarted && (
          <AnimatedText isAnimating={isAnimating} onComplete={onComplete} />
        )}
      </p>
    </div>
  );
}

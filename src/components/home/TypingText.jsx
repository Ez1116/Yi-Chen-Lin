import { useTypingAnimation } from '../../hooks/useTypingAnimation';
import styles from './TypingText.module.css';

const FULL_TEXT =
  'Science education researcher from Taiwan. I\u2019m interested in scientific inquiry, systems thinking, digital learning, and marine education. Away from research, I\u2019m usually out with my camera.';

// The full text is always laid out and the untyped part is transparent,
// so words never jump to the next line while typing.
function Text({ typedLength }) {
  return (
    <>
      {FULL_TEXT.slice(0, typedLength)}
      <span className={styles.untyped}>{FULL_TEXT.slice(typedLength)}</span>
    </>
  );
}

function AnimatedText({ isAnimating, onComplete }) {
  const typed = useTypingAnimation(FULL_TEXT, isAnimating, onComplete);
  return <Text typedLength={typed.length} />;
}

export default function TypingText({ isStarted, isAnimating, onComplete }) {
  return (
    <div className={styles.typingContainer}>
      <p className={styles.mainText}>
        {isStarted ? (
          <AnimatedText isAnimating={isAnimating} onComplete={onComplete} />
        ) : (
          <Text typedLength={0} />
        )}
      </p>
    </div>
  );
}

import { useApp } from '../../context/AppContext';
import { pages, pageIndex } from '../../data/pages';
import styles from './PageArrows.module.css';

function Arrow({ page, side, onClick }) {
  if (!page) return null;
  return (
    <button
      type="button"
      className={`${styles.arrow} ${styles[side]}`}
      onClick={onClick}
      aria-label={`${side === 'left' ? 'Previous' : 'Next'} page: ${page.label}`}
    >
      <svg viewBox="0 0 24 24" className={styles.icon} aria-hidden="true">
        <path d={side === 'left' ? 'M15 4 7 12l8 8' : 'm9 4 8 8-8 8'} />
      </svg>
    </button>
  );
}

export default function PageArrows() {
  const { targetPage, navigateTo } = useApp();
  const index = pageIndex(targetPage);
  const previous = pages[index - 1];
  const next = pages[index + 1];

  return (
    <>
      <Arrow page={previous} side="left" onClick={() => navigateTo(previous.id)} />
      <Arrow page={next} side="right" onClick={() => navigateTo(next.id)} />
    </>
  );
}

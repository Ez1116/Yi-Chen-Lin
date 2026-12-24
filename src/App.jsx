import { useState, useRef, useLayoutEffect } from 'react';
import { AppContext } from './context/AppContext';
import NavBar from './components/layout/NavBar';
import PageArrows from './components/layout/PageArrows';
import PageBackground from './components/layout/PageBackground';
import HomePage from './components/pages/HomePage';
import DeveloperPage from './components/pages/DeveloperPage';
import PublicationsPage from './components/pages/PublicationsPage';
import ActivityPage from './components/pages/ActivityPage';
import { pages, pageIndex } from './data/pages';
import { useSwipeNavigation } from './hooks/useSwipeNavigation';

const SLIDE_DISTANCE = 60;
const FADE_OUT = 250; // ms; matches .slidingOut in the page styles
const FADE_OUT_AFTER_DRAG = 160; // the finger has already done part of the fade

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  // Set at click time, so the background and nav change along with the content
  const [targetPage, setTargetPage] = useState('home');
  const [slidingOutPage, setSlidingOutPage] = useState(null);
  const isTransitioningRef = useRef(false);
  const stageRef = useRef(null);
  const isDraggedRef = useRef(false);
  const directionRef = useRef(0);

  // Moves and fades the page content; the background photo stays in place
  const moveStage = (x, opacity = 1, duration = 0) => {
    const { style } = stageRef.current;
    style.transition = duration
      ? `transform ${duration}ms ease-out, opacity ${duration}ms ease-out`
      : 'none';
    style.transform = x && !prefersReducedMotion() ? `translateX(${x}px)` : '';
    style.opacity = opacity;
  };

  const navigateTo = (pageName) => {
    if (pageName === currentPage || isTransitioningRef.current) return;

    isTransitioningRef.current = true;
    setTargetPage(pageName);
    setSlidingOutPage(currentPage);

    const direction = pageIndex(pageName) > pageIndex(currentPage) ? 1 : -1;
    const duration = isDraggedRef.current ? FADE_OUT_AFTER_DRAG : FADE_OUT;
    directionRef.current = direction;
    isDraggedRef.current = false;
    moveStage(-direction * SLIDE_DISTANCE, 0, duration);

    setTimeout(() => {
      setCurrentPage(pageName);
      setSlidingOutPage(null);
      isTransitioningRef.current = false;
      window.scrollTo(0, 0);
    }, duration);
  };

  // The new page comes in from the side the visitor is heading towards,
  // while its own styles fade it in
  useLayoutEffect(() => {
    if (!directionRef.current) return;
    moveStage(directionRef.current * SLIDE_DISTANCE);
    stageRef.current.getBoundingClientRect(); // apply the start position first
    moveStage(0, 1, 500);
  }, [currentPage]);

  const neighbour = (direction) => pages[pageIndex(currentPage) + direction];

  const settle = () => {
    isDraggedRef.current = false;
    moveStage(0, 1, 300);
  };

  useSwipeNavigation({
    isBusy: () => isTransitioningRef.current,
    onDrag: (dx) => {
      // The finger plays the first part of the page change: the text eases
      // towards SLIDE_DISTANCE and fades, or barely moves if there is no page
      const progress = 1 - Math.exp(-Math.abs(dx) / 100);
      const page = neighbour(dx < 0 ? 1 : -1);
      isDraggedRef.current = true;
      moveStage(
        Math.sign(dx) * progress * SLIDE_DISTANCE * (page ? 1 : 0.4),
        page ? 1 - progress * 0.75 : 1
      );
    },
    onSettle: settle,
    onSwipe: (direction) => {
      const page = neighbour(direction);
      if (page) navigateTo(page.id);
      else settle();
    },
  });

  return (
    <AppContext.Provider value={{ currentPage, targetPage, navigateTo }}>
      <PageBackground />
      <NavBar />
      <PageArrows />
      <main ref={stageRef}>
        <HomePage
          isActive={currentPage === 'home'}
          isSlidingOut={slidingOutPage === 'home'}
        />
        <PublicationsPage
          isActive={currentPage === 'publications'}
          isSlidingOut={slidingOutPage === 'publications'}
        />
        <ActivityPage
          isActive={currentPage === 'activity'}
          isSlidingOut={slidingOutPage === 'activity'}
        />
        <DeveloperPage
          isActive={currentPage === 'developer'}
          isSlidingOut={slidingOutPage === 'developer'}
        />
      </main>
    </AppContext.Provider>
  );
}

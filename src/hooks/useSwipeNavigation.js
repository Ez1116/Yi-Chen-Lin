import { useEffect, useRef } from 'react';

const EDGE_GUARD = 24; // px left to the phone's own back/forward gesture
const LOCK_DISTANCE = 10; // px moved before deciding horizontal vs vertical
const DIRECTION_RATIO = 1.5; // how clearly horizontal a movement must be
const SWIPE_DISTANCE = 60;
const FLICK_DISTANCE = 30;
const FLICK_SPEED = 0.4; // px per ms
const WHEEL_DISTANCE = 60;
const WHEEL_IDLE = 150; // ms without events that ends a trackpad gesture
const WHEEL_COOLDOWN = 500;

/**
 * Horizontal touch swipes and trackpad / wheel scrolls.
 * onDrag(dx) follows the finger, onSettle() cancels, onSwipe(±1) changes page.
 */
export function useSwipeNavigation(handlers) {
  const handlersRef = useRef(handlers);
  handlersRef.current = handlers;

  useEffect(() => {
    let touch = null;

    const cancelTouch = () => {
      if (touch?.horizontal) handlersRef.current.onSettle();
      touch = null;
    };

    const onTouchStart = (e) => {
      if (e.touches.length > 1) {
        cancelTouch();
        return;
      }
      const { clientX: x, clientY: y } = e.touches[0];
      const nearEdge = x < EDGE_GUARD || x > window.innerWidth - EDGE_GUARD;
      const zoomedIn = (window.visualViewport?.scale ?? 1) > 1.01;
      const selecting = window.getSelection()?.isCollapsed === false;
      if (nearEdge || zoomedIn || selecting || handlersRef.current.isBusy()) return;
      touch = { x, y, dx: 0, time: e.timeStamp, horizontal: false };
    };

    const onTouchMove = (e) => {
      if (!touch) return;
      const dx = e.touches[0].clientX - touch.x;
      const dy = e.touches[0].clientY - touch.y;

      if (!touch.horizontal) {
        if (Math.hypot(dx, dy) < LOCK_DISTANCE) return;
        if (!e.cancelable || Math.abs(dx) < Math.abs(dy) * DIRECTION_RATIO) {
          touch = null; // a vertical scroll
          return;
        }
        touch.horizontal = true;
      }

      if (e.cancelable) e.preventDefault();
      touch.dx = dx;
      handlersRef.current.onDrag(dx);
    };

    const onTouchEnd = (e) => {
      if (!touch?.horizontal) {
        touch = null;
        return;
      }
      const distance = Math.abs(touch.dx);
      const speed = distance / Math.max(e.timeStamp - touch.time, 1);
      const direction = touch.dx < 0 ? 1 : -1;
      touch = null;
      if (distance > SWIPE_DISTANCE || (distance > FLICK_DISTANCE && speed > FLICK_SPEED)) {
        handlersRef.current.onSwipe(direction);
      } else {
        handlersRef.current.onSettle();
      }
    };

    let total = 0;
    let lastTime = -Infinity;
    // Set after a page change, so the trackpad's momentum can't trigger another
    let lock = null;

    const onWheel = (e) => {
      if (e.ctrlKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY) * DIRECTION_RATIO) return;
      e.preventDefault(); // otherwise the browser may go back in history

      const delta = e.deltaMode === 1 ? e.deltaX * 16 : e.deltaX;
      const size = Math.abs(delta);
      const direction = Math.sign(delta);

      if (e.timeStamp - lastTime > WHEEL_IDLE) {
        total = 0;
        lock = null;
      }
      lastTime = e.timeStamp;

      if (lock) {
        if (e.timeStamp - lock.time < WHEEL_COOLDOWN) return;
        // Momentum only fades: speeding up or reversing means a new swipe
        const isNewSwipe = direction !== lock.direction || size > lock.slowest + 20;
        lock.slowest = Math.min(lock.slowest, size);
        if (!isNewSwipe) return;
        lock = null;
        total = 0;
      }

      if (Math.sign(total) !== direction) total = 0;
      total += delta;
      if (Math.abs(total) >= WHEEL_DISTANCE && !handlersRef.current.isBusy()) {
        lock = { time: e.timeStamp, direction, slowest: Infinity };
        total = 0;
        handlersRef.current.onSwipe(direction);
      }
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd);
    window.addEventListener('touchcancel', cancelTouch);
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', cancelTouch);
      window.removeEventListener('wheel', onWheel);
    };
  }, []);
}

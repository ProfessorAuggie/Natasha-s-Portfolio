import { useCallback, useRef, type TouchEvent as ReactTouchEvent } from "react";

export function useSwipe(step: (direction: 1 | -1) => void) {
  const start = useRef<{ clientX: number; clientY: number } | null>(null);

  // Chromium can suppress the next tap after a fast swipe. Claim the
  // horizontal gesture before it ends, leaving scroll and pinch zoom native.
  // React's delegated touchmove listener is passive.
  const ref = useCallback((node: HTMLElement | SVGSVGElement | null) => {
    if (!node) return;
    function move(event: Event) {
      if (!(event instanceof TouchEvent)) return;
      const point = start.current;
      if (!point || event.touches.length !== 1 || !event.cancelable) return;
      const dx = event.touches[0].clientX - point.clientX;
      const dy = event.touches[0].clientY - point.clientY;
      if (Math.abs(dx) > Math.max(8, Math.abs(dy) * 2)) event.preventDefault();
    }
    node.addEventListener("touchmove", move, { passive: false });
    return () => node.removeEventListener("touchmove", move);
  }, []);

  return {
    ref,
    onTouchStart(event: ReactTouchEvent) {
      start.current = event.touches.length === 1 ? event.touches[0] : null;
    },
    onTouchCancel() {
      start.current = null;
    },
    onTouchEnd(event: ReactTouchEvent) {
      const point = start.current;
      start.current = null;
      if (!point) return;
      const dx = event.changedTouches[0].clientX - point.clientX;
      const dy = event.changedTouches[0].clientY - point.clientY;
      if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 2)) {
        step(dx < 0 ? 1 : -1);
      }
    },
  };
}

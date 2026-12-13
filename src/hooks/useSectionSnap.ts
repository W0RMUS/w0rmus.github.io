import { useEffect } from 'react';

/** Where snapping is on: mouse or trackpad, a roomy screen, motion allowed. */
const SNAP_QUERY =
  '(hover: hover) and (pointer: fine) and (min-width: 768px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)';

/** Scroll offsets within this many pixels count as the same position. */
const TOLERANCE = 4;

/**
 * Wheel events closer together than this belong to the same gesture, such as
 * the momentum tail of a trackpad swipe. One gesture moves one section.
 */
const GESTURE_GAP_MS = 120;

/** Snap duration: a full-screen move takes about 650ms. */
const duration = (distance: number) =>
  Math.min(800, Math.max(380, 300 + distance * 0.5));

/**
 * Easing for the snap, as a CSS-style cubic-bezier. Starts with momentum,
 * as if the scroll carried on, and lands softly without a visible stop.
 */
const EASE = cubicBezier(0.25, 0.6, 0.2, 1);

interface Span {
  start: number;
  end: number;
  /** Marked `data-snap="free"`: never snapped into, through or out of. */
  free: boolean;
}

/**
 * Directional section snapping for the one-pager.
 *
 * CSS scroll snap picks the nearest snap point, so a small wheel or trackpad
 * move gets pulled back to the section you started in. This hook moves on to
 * the next section in the direction you scroll instead. A wheel or trackpad
 * move that would cross a section edge is turned into one smooth eased
 * animation straight away, so there is no stop-then-snap. Sections taller
 * than the screen scroll natively until their edge comes into view. Keyboard
 * and scrollbar scrolling snap once they end. Touch screens and
 * reduced-motion users keep plain native scrolling.
 *
 * A section with `data-snap="free"` (Section's `snap={false}`) opts out:
 * while any part of it is on screen, scrolling is plain native scrolling.
 *
 * @param selector the elements to snap to, in page order
 */
export function useSectionSnap(selector: string) {
  useEffect(() => {
    const media = window.matchMedia(SNAP_QUERY);
    const root = document.documentElement;
    let anchorY = window.scrollY;
    let frame = 0;
    let animating = false;
    let lastWheel = 0;
    let lastWheelSize = 0;
    let swallowGesture = false;
    let debounce = 0;

    const navOffset = () =>
      parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
    const viewHeight = () => window.innerHeight - navOffset();
    const maxScroll = () => root.scrollHeight - window.innerHeight;

    const spans = (): Span[] => {
      const offset = navOffset();
      return Array.from(document.querySelectorAll<HTMLElement>(selector)).map(
        (el) => {
          const rect = el.getBoundingClientRect();
          const start = rect.top + window.scrollY - offset;
          return {
            start,
            end: start + rect.height,
            free: el.dataset.snap === 'free'
          };
        }
      );
    };

    /**
     * True when the browser should scroll on its own at scroll position y:
     * one section fills the whole screen, or an opted-out section is in view.
     */
    const scrollsFreely = (y: number, all: Span[]) => {
      const view = viewHeight();
      return all.some((s) =>
        s.free
          ? s.start < y + view - TOLERANCE && s.end > y + TOLERANCE
          : s.start <= y + TOLERANCE && s.end >= y + view - TOLERANCE
      );
    };

    /** The next resting place from y in the given direction. */
    const targetFrom = (y: number, direction: number, all: Span[]) => {
      const max = maxScroll();
      if (direction > 0) {
        const next = all.find((s) => s.start > y + TOLERANCE);
        return Math.min(next ? next.start : max, max);
      }
      const previous = [...all].reverse().find((s) => s.start < y - TOLERANCE);
      if (!previous) return 0;
      // Going up into a tall section: show its end, not its top.
      const view = viewHeight();
      return previous.end - previous.start > view
        ? Math.max(previous.start, previous.end - view)
        : previous.start;
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      animating = false;
    };

    const animateTo = (target: number) => {
      stop();
      const from = window.scrollY;
      const distance = target - from;
      if (Math.abs(distance) <= TOLERANCE) return;
      const time = duration(Math.abs(distance));
      const began = performance.now();
      animating = true;
      const step = (now: number) => {
        const t = Math.min(1, (now - began) / time);
        window.scrollTo({
          top: from + distance * EASE(t),
          behavior: 'instant'
        });
        if (t < 1) {
          frame = requestAnimationFrame(step);
        } else {
          animating = false;
          anchorY = target;
        }
      };
      frame = requestAnimationFrame(step);
    };

    const onWheel = (event: WheelEvent) => {
      if (!media.matches || event.ctrlKey) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;

      const now = performance.now();
      const size = Math.abs(event.deltaY);
      const sameGesture =
        now - lastWheel < GESTURE_GAP_MS && size <= lastWheelSize + 2;
      lastWheel = now;
      lastWheelSize = size;

      // While a snap runs, and for the rest of the gesture that started it,
      // the wheel is ignored so one swipe never skips two sections.
      if (animating || (swallowGesture && sameGesture)) {
        event.preventDefault();
        return;
      }
      swallowGesture = false;

      const y = window.scrollY;
      const all = spans();
      // Reading inside a tall or opted-out section: let the browser scroll.
      if (scrollsFreely(y + event.deltaY, all)) return;

      const target = targetFrom(y, Math.sign(event.deltaY), all);
      if (Math.abs(target - y) <= TOLERANCE) return;
      event.preventDefault();
      swallowGesture = true;
      animateTo(target);
    };

    // Keyboard, scrollbar and anything else: snap once the scroll ends.
    const settle = () => {
      if (!media.matches || animating) return;
      const y = window.scrollY;
      const all = spans();
      const direction = Math.sign(y - anchorY);
      if (scrollsFreely(y, all) || direction === 0) {
        anchorY = y;
        return;
      }
      animateTo(targetFrom(y, direction, all));
    };

    const onScroll = () => {
      window.clearTimeout(debounce);
      debounce = window.setTimeout(settle, 150);
    };

    // Grabbing the scrollbar or pressing a key cancels a running snap.
    const interrupt = () => {
      if (animating) {
        stop();
        anchorY = window.scrollY;
      }
    };

    const hasScrollEnd = 'onscrollend' in window;
    if (hasScrollEnd) {
      window.addEventListener('scrollend', settle);
    } else {
      window.addEventListener('scroll', onScroll, { passive: true });
    }
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', interrupt);
    window.addEventListener('pointerdown', interrupt);

    return () => {
      stop();
      window.clearTimeout(debounce);
      window.removeEventListener('scrollend', settle);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', interrupt);
      window.removeEventListener('pointerdown', interrupt);
    };
  }, [selector]);
}

/** A CSS cubic-bezier(x1, y1, x2, y2) timing function as a JS function. */
function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const curve = (a: number, b: number, t: number) =>
    3 * a * (1 - t) ** 2 * t + 3 * b * (1 - t) * t ** 2 + t ** 3;
  const slope = (a: number, b: number, t: number) =>
    3 * a * (1 - t) ** 2 + 6 * (b - a) * (1 - t) * t + 3 * (1 - b) * t ** 2;

  return (x: number) => {
    if (x <= 0 || x >= 1) return x <= 0 ? 0 : 1;
    // Newton's method finds the curve parameter whose x matches
    let t = x;
    for (let i = 0; i < 8; i++) {
      const error = curve(x1, x2, t) - x;
      const d = slope(x1, x2, t);
      if (Math.abs(error) < 1e-5 || d === 0) break;
      t = Math.max(0, Math.min(1, t - error / d));
    }
    return curve(y1, y2, t);
  };
}

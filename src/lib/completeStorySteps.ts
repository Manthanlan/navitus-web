import { gsap, type ScrollTrigger } from "@/lib/gsap";

// Each topic occupies one equal interval of the scrubbed timeline. Move the
// viewport to its boundary so the artwork, text and progress bar stay in sync.
export function completeStorySteps(trigger: ScrollTrigger, intervals: number) {
  const events = new AbortController();
  const { signal } = events;
  let travel: gsap.core.Tween | undefined;
  let previous = window.scrollY;
  let settleTimer = 0;
  let lastWheel = -Infinity;

  function advance(direction: number, partialOnly = false) {
    const span = trigger.end - trigger.start;
    const y = window.scrollY;
    if (span <= 0 || y < trigger.start - 0.5 || y > trigger.end + 0.5) return false;
    if (travel) return true;

    const stepSize = span / intervals;
    const position = (y - trigger.start) / stepSize;
    const nearest = Math.round(position);
    const aligned = Math.abs(nearest - position) * stepSize <= 0.5;
    if (partialOnly && aligned) return false;
    const target = aligned
      ? nearest + direction
      : direction > 0 ? Math.ceil(position) : Math.floor(position);
    if (target < 0 || target > intervals) return false;

    clearTimeout(settleTimer);
    const state = { position };
    travel = gsap.to(state, {
      position: target,
      duration: Math.max(0.2, Math.abs(target - position) * 1.05),
      ease: "sine.inOut",
      onUpdate: () => {
        const top = trigger.start + (trigger.end - trigger.start) * state.position / intervals;
        window.scrollTo({ top: Math.round(top), behavior: "instant" });
      },
      onComplete: () => {
        previous = window.scrollY;
        travel = undefined;
      },
    });
    return true;
  }

  function ignore(event: MouseEvent | KeyboardEvent) {
    return event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey ||
      (event.target instanceof Element && event.target.closest("#mobile-menu, #about-menu, input, textarea, select, [contenteditable]"));
  }

  window.addEventListener("wheel", (event) => {
    if (ignore(event) || !event.cancelable || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    const now = performance.now();
    const momentum = now - lastWheel < 110 && Math.abs(event.deltaY) < 12;
    lastWheel = now;
    if (momentum || advance(Math.sign(event.deltaY))) event.preventDefault();
    else lastWheel = -Infinity;
  }, { signal, passive: false });

  window.addEventListener("keydown", (event) => {
    if (ignore(event) || event.shiftKey) return;
    const down = event.key === "ArrowDown" || event.key === "PageDown";
    const up = event.key === "ArrowUp" || event.key === "PageUp";
    if ((down || up) && advance(down ? 1 : -1)) event.preventDefault();
  }, { signal });

  // Let native touch gestures and scrollbar drags run, then finish only the
  // remaining distance. An exact landing must never advance another topic.
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    const direction = Math.sign(y - previous);
    previous = y;
    clearTimeout(settleTimer);
    if (y < trigger.start - 0.5 || y > trigger.end + 0.5) {
      travel?.kill();
      travel = undefined;
      return;
    }
    if (travel || !direction) return;
    settleTimer = window.setTimeout(() => advance(direction, true), 90);
  }, { signal, passive: true });

  return () => {
    events.abort();
    clearTimeout(settleTimer);
    travel?.kill();
  };
}

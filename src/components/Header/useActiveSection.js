import { useCallback, useEffect, useRef, useState } from 'react';

// Scroll positions can be a fraction of a pixel off on zoomed or high-DPI screens.
const TOLERANCE = 2;

// Returns the ID of the section for the current scroll position, or null above the first one.
function findActiveSection(ids) {
  const scrollTop = window.pageYOffset;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

  // A section starts when its top reaches the middle of the window.
  const sections = ids
    .map(id => ({ id, element: document.getElementById(id) }))
    .filter(({ element }) => element)
    .map(({ id, element }) => ({
      id,
      start: element.getBoundingClientRect().top + scrollTop - window.innerHeight / 2,
    }));

  const reachable = sections.filter(({ start }) => start <= maxScroll);
  const unreachable = sections.slice(reachable.length);
  const lastStart = reachable.length ? reachable[reachable.length - 1].start : 0;

  // On very tall screens the page can end before the last sections get that far,
  // so share the scrolling that is left between them.
  const step = (maxScroll - lastStart) / unreachable.length;
  const starts = [
    ...reachable,
    ...unreachable.map(({ id }, index) => ({ id, start: lastStart + step * (index + 0.5) })),
  ];

  const passed = starts.filter(({ start }) => scrollTop >= start - TOLERANCE);
  return passed.length ? passed[passed.length - 1].id : null;
}

// Tracks which section to highlight in the menu. Call selectSection when a menu link is clicked:
// that section stays highlighted until the visitor scrolls, even if the page is too short to reach it.
function useActiveSection(ids) {
  const [active, setActive] = useState(null);
  const selected = useRef(null);

  useEffect(() => {
    const update = () => setActive(selected.current || findActiveSection(ids));
    const clearSelected = () => { selected.current = null; };
    const updateOn = ['scroll', 'resize', 'load'];
    const clearOn = ['wheel', 'touchmove', 'keydown', 'mousedown'];

    updateOn.forEach(name => window.addEventListener(name, update, { passive: true }));
    clearOn.forEach(name => window.addEventListener(name, clearSelected, { passive: true }));
    update();

    return () => {
      updateOn.forEach(name => window.removeEventListener(name, update));
      clearOn.forEach(name => window.removeEventListener(name, clearSelected));
    };
  }, [ids]);

  const selectSection = useCallback(id => {
    selected.current = id;
    setActive(id);
  }, []);

  return [active, selectSection];
}

export default useActiveSection;

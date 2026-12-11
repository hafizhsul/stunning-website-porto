import { useEffect, useRef, type RefObject } from 'react';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

let activeScrollLockCount = 0;
let initialBodyOverflow = '';

function lockBodyScroll() {
  if (activeScrollLockCount === 0) {
    initialBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }
  activeScrollLockCount += 1;
}

function unlockBodyScroll() {
  activeScrollLockCount = Math.max(0, activeScrollLockCount - 1);
  if (activeScrollLockCount === 0) {
    document.body.style.overflow = initialBodyOverflow;
  }
}

/**
 * Shared accessibility lifecycle for dialogs/drawers:
 * locks body scroll, moves initial focus inside the container, traps Tab,
 * and restores focus to the opener element when closed.
 */
export function useModalA11y(
  isOpen: boolean,
  containerRef: RefObject<HTMLElement | null>,
  initialFocusRef?: RefObject<HTMLElement | null>
) {
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    openerRef.current = document.activeElement as HTMLElement | null;
    lockBodyScroll();

    const focusTimer = window.setTimeout(() => {
      if (initialFocusRef?.current) {
        initialFocusRef.current.focus();
        return;
      }
      const root = containerRef.current;
      if (!root) return;
      const first = Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).find(
        (el) => el.offsetParent !== null
      );
      first?.focus();
    }, 20);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const root = containerRef.current;
      if (!root) return;

      const items = Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (el) => el.offsetParent !== null
      );
      if (items.length === 0) return;

      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (!root.contains(active) || active === first) {
          event.preventDefault();
          last.focus();
        }
      } else if (!root.contains(active) || active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      unlockBodyScroll();

      const prev = openerRef.current;
      if (prev && document.contains(prev)) {
        try {
          prev.focus();
        } catch {
          // Ignore if opener can no longer receive focus.
        }
      }
    };
  }, [isOpen, containerRef, initialFocusRef]);
}

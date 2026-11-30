import type { MouseEvent } from 'react';
import { NAV_ITEMS } from '../data/portfolioData';

const VALID_SECTION_IDS = new Set(NAV_ITEMS.map((item) => item.id));

let programmaticScrollTarget: string | null = null;
let programmaticLockTimer: number | undefined;

/**
 * Temporarily pauses scroll-based URL replacement while a programmatic smooth scroll is in flight.
 */
export function lockScrollUrlSync(targetSectionId: string, durationMs = 900): void {
  programmaticScrollTarget = targetSectionId;
  if (programmaticLockTimer !== undefined) {
    window.clearTimeout(programmaticLockTimer);
  }
  programmaticLockTimer = window.setTimeout(() => {
    programmaticScrollTarget = null;
    programmaticLockTimer = undefined;
  }, durationMs);
}

/**
 * Updates the browser URL with replaceState during manual scrolling,
 * respecting any active programmatic scroll lock.
 */
export function syncUrlWithSection(activeSectionId: string): void {
  if (programmaticScrollTarget !== null) {
    if (activeSectionId === programmaticScrollTarget) {
      programmaticScrollTarget = null;
      if (programmaticLockTimer !== undefined) {
        window.clearTimeout(programmaticLockTimer);
        programmaticLockTimer = undefined;
      }
    } else {
      return;
    }
  }

  const nextPath = getPathForSection(activeSectionId);
  if (window.location.pathname !== nextPath || window.location.hash) {
    window.history.replaceState({ sectionId: activeSectionId }, '', nextPath);
  }
}

/**
 * Maps a section ID to a clean URL path (e.g. 'home' -> '/', 'projects' -> '/projects').
 */
export function getPathForSection(sectionId: string): string {
  const matched = NAV_ITEMS.find((item) => item.id === sectionId);
  if (matched) return matched.path;
  return sectionId === 'home' ? '/' : `/${sectionId}`;
}

/**
 * Extracts a valid section ID from a pathname (e.g. '/projects' -> 'projects', '/' -> 'home').
 */
export function getSectionFromPath(pathname: string): string {
  const clean = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (!clean || clean === 'home') return 'home';
  return VALID_SECTION_IDS.has(clean) ? clean : 'home';
}

/**
 * Smoothly scrolls to a section by ID without mutating the URL hash.
 */
export function scrollToSection(sectionId: string, behavior: ScrollBehavior = 'smooth'): void {
  if (sectionId === 'home') {
    window.scrollTo({ top: 0, behavior });
    return;
  }

  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior, block: 'start' });
  }
}

/**
 * Navigates to a section with a clean path URL (e.g. /projects) using pushState.
 */
export function navigateToSection(
  sectionId: string,
  event?: MouseEvent<HTMLAnchorElement>
): void {
  if (event) {
    // Allow standard browser behavior for new-tab / modifier clicks
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
  }

  lockScrollUrlSync(sectionId);

  const nextPath = getPathForSection(sectionId);
  if (window.location.pathname !== nextPath || window.location.hash) {
    window.history.pushState({ sectionId }, '', nextPath);
  }

  scrollToSection(sectionId, 'smooth');
}

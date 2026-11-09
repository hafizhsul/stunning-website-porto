/** Pure helpers for the portfolio. Kept React-free so they can be tested with node:test. */

export type SectionOffset = { id: string; top: number };

/** Section whose top has passed the scroll position (plus a navbar offset). */
export function getActiveSection(
  sections: readonly SectionOffset[],
  y: number,
  offset = 140,
): string {
  const pos = y + offset;
  let current = "";
  for (const section of sections) {
    if (section.top <= pos) current = section.id;
  }
  return current;
}

/** Filter projects by category. "All" returns the list untouched. */
export function filterProjects<T extends { category: string }>(
  projects: readonly T[],
  filter: string,
): readonly T[] {
  return filter === "All"
    ? projects
    : projects.filter((project) => project.category === filter);
}

/** Clamp `current + delta` into `[0, length - 1]`. */
export function stepIndex(current: number, delta: number, length: number): number {
  if (length <= 0) return 0;
  return Math.min(Math.max(current + delta, 0), length - 1);
}

/**
 * Index to move focus to when Tab is pressed inside a focus trap.
 * Returns null when the browser default is already correct.
 */
export function getTrapTarget(
  activeIndex: number,
  count: number,
  shift: boolean,
): number | null {
  if (count <= 0) return null;
  if (shift && activeIndex === 0) return count - 1;
  if (!shift && activeIndex === count - 1) return 0;
  return null;
}
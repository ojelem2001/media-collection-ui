import { DecadeFilter } from '../models/decade.enum';

/**
 * Ближайший год в years строго больше (direction > 0) или строго меньше (direction < 0) current.
 * null — если такого нет.
 */
export function findAdjacentYear(
  years: number[],
  current: number,
  direction: -1 | 1
): number | null {
  const sorted = [...years].sort((a, b) => a - b);
  if (direction > 0) {
    return sorted.find(y => y > current) ?? null;
  }
  return [...sorted].reverse().find(y => y < current) ?? null;
}

/** Начало десятилетия для года: 1989 → 1980, 2000 → 2000. */
export function decadeOfYear(year: number): number {
  return Math.floor(year / 10) * 10;
}

/** Декада (из decadeFilters), к которой относится год. null — если нет. */
export function findDecadeKey(
  decadeFilters: DecadeFilter[],
  year: number
): DecadeFilter | null {
  const start = decadeOfYear(year);
  return decadeFilters.find(d => {
    if (d === DecadeFilter.ALL) return false;
    return parseInt(String(d).slice(0, 4), 10) === start;
  }) ?? null;
}

/** Годы декады, отфильтрованные по availableYears. Для ALL — пусто. */
export function yearsInDecade(
  decade: DecadeFilter,
  availableYears: number[]
): number[] {
  if (decade === DecadeFilter.ALL) return [];
  const base = parseInt(String(decade).slice(0, 4), 10);
  if (isNaN(base)) return [];
  return Array.from({ length: 10 }, (_, i) => base + i)
    .filter(y => availableYears.includes(y));
}

/** Есть ли в декаде хотя бы один год из availableYears. */
export function isDecadeNonEmpty(
  decade: DecadeFilter,
  availableYears: number[]
): boolean {
  return yearsInDecade(decade, availableYears).length > 0;
}

/**
 * Следующая (direction > 0) или предыдущая (direction < 0) НЕПУСТАЯ декада
 * относительно current, с заворотом. Пустые пропускаются.
 * null — если непустых декад нет вообще.
 */
export function findNextNonEmptyDecade(
  decadeFilters: DecadeFilter[],
  current: DecadeFilter,
  direction: -1 | 1,
  availableYears: number[]
): DecadeFilter | null {
  // Только конкретные декады (без ALL), в порядке как в decadeFilters
  const concrete = decadeFilters.filter(d => d !== DecadeFilter.ALL);
  if (!concrete.length) return null;

  // Если current === ALL — начинаем с края
  let startIdx: number;
  if (current === DecadeFilter.ALL) {
    startIdx = direction > 0 ? -1 : concrete.length;
  } else {
    const idx = concrete.indexOf(current);
    if (idx === -1) return null;
    startIdx = idx;
  }

  // Идём по кругу, пропуская пустые. Максимум concrete.length шагов.
  for (let step = 1; step <= concrete.length; step++) {
    let idx = startIdx + direction * step;
    // заворот
    idx = ((idx % concrete.length) + concrete.length) % concrete.length;
    const candidate = concrete[idx];
    if (isDecadeNonEmpty(candidate, availableYears)) {
      return candidate;
    }
  }
  return null;
}

/** Первая непустая декада (для ALL + →). null — если нет. */
export function firstNonEmptyDecade(
  decadeFilters: DecadeFilter[],
  availableYears: number[]
): DecadeFilter | null {
  return findNextNonEmptyDecade(decadeFilters, DecadeFilter.ALL, 1, availableYears);
}

/** Последняя непустая декада (для ALL + ←). null — если нет. */
export function lastNonEmptyDecade(
  decadeFilters: DecadeFilter[],
  availableYears: number[]
): DecadeFilter | null {
  return findNextNonEmptyDecade(decadeFilters, DecadeFilter.ALL, -1, availableYears);
}
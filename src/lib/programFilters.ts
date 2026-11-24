import type { FaqItem, ProgramFilterState, UmrahProgram } from '../types/models';

export const DEFAULT_PROGRAM_FILTERS: ProgramFilterState = {
  search: '',
  preferredMonth: 'all',
  durationRange: 'all',
  travelerCount: 2,
  roomOccupancy: 'all',
  verifiedOnly: false,
  sortBy: 'recommended',
};

export function normalizeTurkish(value: string): string {
  return value
    .toLocaleLowerCase('tr-TR')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function filterAndSortPrograms(
  programs: UmrahProgram[],
  filters: ProgramFilterState,
): UmrahProgram[] {
  const query = normalizeTurkish(filters.search.trim());

  const filtered = programs.filter((program) => {
    if (filters.verifiedOnly && program.status !== 'verified') {
      return false;
    }

    if (filters.preferredMonth !== 'all' && !program.preferredMonths.includes(filters.preferredMonth)) {
      return false;
    }

    if (filters.durationRange === 'short' && program.durationDays > 8) {
      return false;
    }
    if (filters.durationRange === 'medium' && (program.durationDays < 9 || program.durationDays > 12)) {
      return false;
    }
    if (filters.durationRange === 'long' && program.durationDays < 13) {
      return false;
    }

    if (filters.roomOccupancy !== 'all' && !program.occupancyOptions.includes(filters.roomOccupancy)) {
      return false;
    }

    if (query.length > 0) {
      const searchable = normalizeTurkish(
        `${program.title} ${program.subtitle} ${program.summary} ${program.departureSeasonLabel} ${program.highlights.join(' ')}`,
      );
      if (!searchable.includes(query)) {
        return false;
      }
    }

    return true;
  });

  const sorted = [...filtered];
  if (filters.sortBy === 'duration-asc') {
    sorted.sort((a, b) => a.durationDays - b.durationDays);
  } else if (filters.sortBy === 'duration-desc') {
    sorted.sort((a, b) => b.durationDays - a.durationDays);
  }

  return sorted;
}

export function toggleComparisonSlug(currentSlugs: string[], slug: string, maxItems = 3): string[] {
  if (currentSlugs.includes(slug)) {
    return currentSlugs.filter((item) => item !== slug);
  }
  if (currentSlugs.length >= maxItems) {
    return [...currentSlugs.slice(1), slug];
  }
  return [...currentSlugs, slug];
}

export function filterFaqItems(items: FaqItem[], query: string, category: string): FaqItem[] {
  const normalizedQuery = normalizeTurkish(query.trim());
  return items.filter((item) => {
    if (category !== 'all' && item.category !== category) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    return normalizeTurkish(`${item.question} ${item.answer} ${item.category}`).includes(normalizedQuery);
  });
}

export function formatOccupancyLabel(option: string): string {
  switch (option) {
    case '2-kisilik':
      return '2 Kişilik Oda';
    case '3-kisilik':
      return '3 Kişilik Oda';
    case '4-kisilik':
      return '4 Kişilik Oda';
    case 'aile-odasi':
      return 'Aile Odası Düzeni';
    default:
      return 'Tüm Oda Düzenleri';
  }
}

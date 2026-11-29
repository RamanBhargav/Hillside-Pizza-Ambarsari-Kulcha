export function normalizeString(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function matchesQuery(query: string, ...targets: string[]): boolean {
  if (!query || query.trim() === '') return true;
  const normalizedQuery = normalizeString(query.trim());
  const words = normalizedQuery.split(/\s+/).filter(Boolean);

  const combinedTargets = normalizeString(targets.join(' '));

  return words.every((word) => combinedTargets.includes(word));
}

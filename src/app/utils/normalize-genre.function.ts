export function normalizeGenre(g: string | null | undefined): string {
  return (g ?? '').trim().toLowerCase();
}
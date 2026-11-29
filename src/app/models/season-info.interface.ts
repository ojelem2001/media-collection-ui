export interface ISeasonInfo {
  /** Номер сезона, начиная с 1 */
  number: number;

  /** Год начала сезона (обязательно) */
  year: number;

  /** Год окончания сезона (если сезон шёл несколько лет) */
  endYear?: number | null;

  /** Количество серий в сезоне */
  episodes: number;

  /** Описание сезона */
  description?: string | null;

  /** Постер сезона */
  posterUrl?: string | null;

  /** Опционально: дата премьеры, если нужна точность */
  premiereDate?: string | null; // ISO
}
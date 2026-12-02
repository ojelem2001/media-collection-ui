import { IMedia } from './media.interface';
import { MediaType } from './media.enum';

export interface ISeasonCatalogItem {
  /** Уникальный id в рамках каталога: mediaId или mediaId:sN */
  catalogId: string | undefined;

  /** Ссылка на исходный IMedia */
  mediaId: string | undefined;

  /** Тип: movie / series / book / game */
  type: MediaType;

  /** Название для отображения: «Полиция Майами — 2 сезон» */
  displayTitle: string;

  /** Постер: постер сезона, если есть, иначе постер сериала */
  posterUrl?: string | null;

  /** Год(ы) показа */
  year: number;
  endYear?: number | null;

  /** Для сериала — номер сезона; для остальных null */
  seasonNumber?: number | null;

  /** Кол-во серий для сезона */
  episodes?: number | null;

  /** Описание: сезона, если есть, иначе сериала */
  description?: string | null;

  /** Исходный объект, чтобы не терять данные */
  source: IMedia;
}
import { IMedia } from '../models/media.interface';
import { MediaType } from '../models/media.enum';
import { ISeasonCatalogItem } from '../models/season-catalog-item.interface';

/**
 * Один IMedia → одна единица каталога.
 * Сериал без seasonDetails показывается как одна карточка.
 */
export function mediaToSeasonCatalogItem(media: IMedia): ISeasonCatalogItem {
  return {
    catalogId: media.id,
    mediaId: media.id,
    type: media.type,
    displayTitle: media.title,
    posterUrl: media.posterUrl ?? null,
    year: media.year,
    endYear: media.seriesInfo?.endYear ?? null,
    seasonNumber: null,
    episodes: media.seriesInfo?.episodes ?? null,
    description: media.description ?? null,
    source: media
  };
}
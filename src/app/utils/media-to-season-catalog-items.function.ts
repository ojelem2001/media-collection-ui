import { IMedia } from '../models/media.interface';
import { MediaType } from '../models/media.enum';
import { ISeasonCatalogItem } from '../models/season-catalog-item.interface';
import { mediaToSeasonCatalogItem } from './media-to-season-catalog-item.function';
import { expandSeriesToSeasons } from './expand-series-to-seasons.function';

/**
 * @param expandSeries — если true, сериалы разворачиваются в сезоны.
 *                       Используй true, когда выбран год.
 */
export function mediaToSeasonCatalogItems(media: IMedia[], expandSeries: boolean): ISeasonCatalogItem[] {
  return media.flatMap(m =>
    expandSeries && m.type === MediaType.Series
      ? expandSeriesToSeasons(m)
      : [mediaToSeasonCatalogItem(m)]
  );
}
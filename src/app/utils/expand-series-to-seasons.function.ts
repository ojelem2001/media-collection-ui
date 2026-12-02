import { IMedia } from '../models/media.interface';
import { MediaType } from '../models/media.enum';
import { ISeasonCatalogItem } from '../models/season-catalog-item.interface';
import { mediaToSeasonCatalogItem } from './media-to-season-catalog-item.function';

export function expandSeriesToSeasons(media: IMedia): ISeasonCatalogItem[] {
  if (media.type !== MediaType.Series || !media.seriesInfo?.seasonDetails?.length) {
    return [mediaToSeasonCatalogItem(media)];
  }

  return media.seriesInfo.seasonDetails.map(season => ({
    catalogId: `${media.id}:s${season.number}`,
    mediaId: media.id,
    type: media.type,
    displayTitle: `${media.title} — ${season.number} сезон`,
    posterUrl: season.posterUrl ?? media.posterUrl ?? null,
    year: season.year,
    endYear: season.endYear ?? season.year,
    seasonNumber: season.number,
    episodes: season.episodes,
    description: season.description ?? media.description ?? null,
    source: media
  }));
}

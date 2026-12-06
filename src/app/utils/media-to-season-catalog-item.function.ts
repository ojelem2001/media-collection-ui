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

/**
 * Сериал → список сезонов (или одна карточка, если сезонов нет).
 */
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

/**
 * @param expandSeries — если true, сериалы разворачиваются в сезоны.
 */
export function toCatalogItems(media: IMedia[], expandSeries: boolean): ISeasonCatalogItem[] {
  return media.flatMap(m =>
    expandSeries && m.type === MediaType.Series
      ? expandSeriesToSeasons(m)
      : [mediaToSeasonCatalogItem(m)]
  );
}
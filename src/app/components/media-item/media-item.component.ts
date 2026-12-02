import { Component, computed, input } from '@angular/core';
import { ISeasonCatalogItem } from '../../models/season-catalog-item.interface';
import { IMediaPlatform } from '../../models/media-platform.interface';
import { AggregatorType } from '../../models/aggregator.enum';
import { MediaType } from '../../models/media.enum';

@Component({
  selector: 'app-media-item',
  standalone: true,
  templateUrl: './media-item.component.html',
  styleUrls: ['./media-item.component.scss']
})
export class MediaItemComponent {
  $item = input.required<ISeasonCatalogItem>({ alias: 'item' });

  mediaType = MediaType;
  aggregatorType = AggregatorType;

  /** Исходный медиа — для жанров, рейтингов, описания */
  readonly media = computed(() => this.$item().source);

  readonly genres = computed(() => {
    const m = this.media();
    return m.aggregators?.find(x => x.type === AggregatorType.Kinopoisk)?.genres ?? [];
  });

  getAggregator(media: any, type: AggregatorType): IMediaPlatform | null | undefined {
    return media.aggregators?.find((x: any) => x.type === type);
  }

  /** Подпись годов: «1984–1985» для сезона, «1984» для фильма */
  readonly yearsLabel = computed(() => {
    const item = this.$item();
    return item.endYear && item.endYear !== item.year
      ? `${item.year}–${item.endYear}`
      : `${item.year}`;
  });

  /** «1 сезон» / «22 серии» */
  readonly seasonLabel = computed(() => {
    const item = this.$item();
    if (!item.seasonNumber) return null;
    return `${item.seasonNumber} сезон`;
  });

  readonly episodesLabel = computed(() => {
    const item = this.$item();
    return item.seasonNumber && item.episodes ? `${item.episodes} сер.` : null;
  });
}
import { Component, computed, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ISeasonCatalogItem } from '../../../models/season-catalog-item.interface';
import { IMediaPlatform } from '../../../models/media-platform.interface';
import { AggregatorType } from '../../../models/aggregator.enum';
import { MediaType } from '../../../models/media.enum';

@Component({
  selector: 'app-media-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './media-item.component.html',
  styleUrls: ['./media-item.component.scss'],
})
export class MediaItemComponent {
  $item = input.required<ISeasonCatalogItem>({ alias: 'item' });

  mediaType = MediaType;
  aggregatorType = AggregatorType;

  readonly media = computed(() => this.$item().source);

  readonly isSeries = computed(() => this.media().type === MediaType.Series);

  /** Тип для бейджа: «Фильм» / «Сериал» / «Сезон» */
  readonly typeBadge = computed<'movie' | 'series' | 'season'>(() => {
    const item = this.$item();
    if (item.seasonNumber) return 'season';
    return this.isSeries() ? 'series' : 'movie';
  });

  readonly genres = computed<string[]>(() => {
    const m = this.media();
    return m.aggregators?.find(x => x.type === AggregatorType.Kinopoisk)?.genres ?? [];
  });

  /** Жанры для отображения: 2 + «+N» */
  readonly visibleGenres = computed(() => this.genres().slice(0, 2));
  readonly extraGenresCount = computed(() => Math.max(0, this.genres().length - 2));

  getAggregator(media: any, type: AggregatorType): IMediaPlatform | null | undefined {
    return media.aggregators?.find((x: any) => x.type === type);
  }

  readonly yearsLabel = computed(() => {
    const item = this.$item();
    return item.endYear && item.endYear !== item.year
      ? `${item.year}–${item.endYear}`
      : `${item.year}`;
  });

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
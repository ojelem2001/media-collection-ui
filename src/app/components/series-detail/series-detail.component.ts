import { Component, Input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IMedia } from '../../models/media.interface';
import { ISeasonInfo } from '../../models/season-info.interface';
import { AggregatorType } from '../../models/aggregator.enum';

@Component({
  selector: 'app-series-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './series-detail.component.html',
  styleUrls: ['./series-detail.component.scss']
})
export class SeriesDetailComponent {
  @Input({ required: true }) media!: IMedia;

  readonly aggregatorType = AggregatorType;

  /** Сезоны, отсортированные по номеру */
  readonly seasons = computed<ISeasonInfo[]>(() => {
    const list = this.media.seriesInfo?.seasonDetails ?? [];
    return [...list].sort((a, b) => a.number - b.number);
  });

  /** Рейтинги по агрегаторам для шапки */
  readonly ratings = computed(() => {
    return (this.media.aggregators ?? [])
      .filter(a => a.rating != null)
      .map(a => ({
        type: a.type,
        label: this.aggregatorLabel(a.type),
        rating: a.rating
      }));
  });

  /** Жанры: берём из Кинопоиска, если есть, иначе из IMDb */
  readonly genres = computed<string[]>(() => {
    const kp = this.media.aggregators?.find(a => a.type === AggregatorType.Kinopoisk);
    const imdb = this.media.aggregators?.find(a => a.type === AggregatorType.IMDB);
    return kp?.genres?.length ? kp.genres : (imdb?.genres ?? []);
  });

  /** Описание: приоритет — Кинопоиск, затем общее */
  readonly description = computed<string | null>(() => {
    const kp = this.media.aggregators?.find(a => a.type === AggregatorType.Kinopoisk);
    return kp?.description || this.media.description || null;
  });

  /** Годы показа сериала */
  readonly yearsLabel = computed(() => {
    const start = this.media.year;
    const end = this.media.seriesInfo?.endYear;
    return end && end !== start ? `${start}–${end}` : `${start}`;
  });

  /** Подпись под сезоном: «1984–1985 · 22 серии» */
  seasonLabel(season: ISeasonInfo): string {
    const years = season.endYear && season.endYear !== season.year
      ? `${season.year}–${season.endYear}`
      : `${season.year}`;
    const episodes = season.episodes ? `${season.episodes} сер.` : '';
    return [years, episodes].filter(Boolean).join(' · ');
  }

  private aggregatorLabel(type: AggregatorType): string {
    switch (type) {
      case AggregatorType.IMDB: return 'IMDb';
      case AggregatorType.Kinopoisk: return 'Кинопоиск';
      case AggregatorType.Letterboxd: return 'Letterboxd';
      default: return String(type);
    }
  }
}
import { Component, Input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IMedia } from '../../models';
import { AggregatorType } from '../../models/aggregator.enum';

@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movie-detail.component.html',
  styleUrls: ['./movie-detail.component.scss']
})
export class MovieDetailComponent {
  @Input({ required: true }) media!: IMedia;

  readonly aggregatorType = AggregatorType;

  readonly ratings = computed(() => {
    return (this.media.aggregators ?? [])
      .filter(a => a.rating != null)
      .map(a => ({
        type: a.type,
        label: this.aggregatorLabel(a.type),
        rating: a.rating
      }));
  });

  readonly genres = computed<string[]>(() => {
    const kp = this.media.aggregators?.find(a => a.type === AggregatorType.Kinopoisk);
    const imdb = this.media.aggregators?.find(a => a.type === AggregatorType.IMDB);
    return kp?.genres?.length ? kp.genres : (imdb?.genres ?? []);
  });

  readonly description = computed<string | null>(() => {
    const kp = this.media.aggregators?.find(a => a.type === AggregatorType.Kinopoisk);
    return kp?.description || this.media.description || null;
  });

  /** Год выхода (для фильма — один год) */
  readonly yearLabel = computed(() => `${this.media.year}`);

  private aggregatorLabel(type: AggregatorType): string {
    switch (type) {
      case AggregatorType.IMDB: return 'IMDb';
      case AggregatorType.Kinopoisk: return 'Кинопоиск';
      case AggregatorType.Letterboxd: return 'Letterboxd';
      default: return String(type);
    }
  }
}
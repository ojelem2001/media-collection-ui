import { Component, Input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IMedia } from '../../models';
import { AggregatorType } from '../../models/aggregator.enum';
import { BreadcrumbsComponent, IBreadcrumb } from '../../components/breadcrumbs/breadcrumbs.component';
import { inject } from '@angular/core';
import { ProgressService } from '../../services/progress.service';

@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule, BreadcrumbsComponent],
  templateUrl: './movie-detail.component.html',
  styleUrls: ['./movie-detail.component.scss']
})
export class MovieDetailComponent {
  @Input({ required: true }) media!: IMedia;
  @Input() userId: string | null = null;
  @Input() similar: IMedia[] = [];   // передаём из роутера, чтобы не грузить дважды

  private progress = inject(ProgressService);
  readonly isWatched = computed(() => this.media.id ? this.progress.isMediaWatched(this.media.id) : false);
  toggleWatched(): void { if (this.media.id) this.progress.toggleMedia(this.media.id); }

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

  readonly breadcrumbs = computed<IBreadcrumb[]>(() => {
    const base: IBreadcrumb[] = [{ label: 'Коллекция', link: this.userId ? `/${this.userId}/collection` : '/' }];
    return [...base, { label: this.media.title }];
  });
}
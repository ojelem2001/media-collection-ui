import { Component, Input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IMedia } from '../../../models/media.interface';
import { AggregatorType } from '../../../models/aggregator.enum';
import { BreadcrumbsComponent, IBreadcrumb } from '../breadcrumbs/breadcrumbs.component';
import { inject } from '@angular/core';
import { ProgressService } from '../../../services/progress.service';
import { AuthService } from '../../../services/auth-api.service';

@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule, BreadcrumbsComponent],
  templateUrl: './movie-detail.component.html',
  styleUrls: ['./movie-detail.component.scss']
})
export class MovieDetailComponent {
  @Input({ required: true }) media!: IMedia;
  @Input() similar: IMedia[] = [];   // передаём из роутера, чтобы не грузить дважды
  
  private auth = inject(AuthService);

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
    let user = this.auth.currentUser();
    if (user?.id){
      const baseLink = `/${user.id}/collection`;
      return [
        { label: 'Коллекция', link: baseLink },
        { label: 'Фильмы', link: baseLink, queryParams: { type: 0 } },
        { label: this.media.title },
      ];      
    }else{
      const baseLink = '/';
      return [
        { label: 'Главная', link: baseLink },
        { label: this.media.title }
      ];            
    }
  });
}
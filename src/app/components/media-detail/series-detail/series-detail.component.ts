import { Component, Input, computed, inject, signal, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IMedia } from '../../../models/media.interface';
import {  ISeasonInfo } from '../../../models/season-info.interface';
import { ICastMember } from '../../../models/cast-member.interface';
import { AggregatorType } from '../../../models/aggregator.enum';
import { ProgressService } from '../../../services/progress.service';
import { BreadcrumbsComponent, IBreadcrumb } from '../breadcrumbs/breadcrumbs.component';
import { AuthService } from '../../../services/auth-api.service';

@Component({
  selector: 'app-series-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, BreadcrumbsComponent],
  templateUrl: './series-detail.component.html',
  styleUrls: ['./series-detail.component.scss']
})
export class SeriesDetailComponent {
  readonly media = input.required<IMedia>();
  readonly similar = input<IMedia[]>([]);
    private auth = inject(AuthService);

  private progress = inject(ProgressService);
  
  readonly $expandedSeasons = signal<Set<number>>(new Set());

  readonly $descExpanded = signal(false);

  readonly aggregatorType = AggregatorType;
  
  readonly isLongDescription = computed(() => (this.description()?.length ?? 0) > 280);

  /** Сезоны, отсортированные по номеру */
  readonly seasons = computed<ISeasonInfo[]>(() => {
    const list = this.media().seriesInfo?.seasonDetails ?? [];
    return [...list].sort((a, b) => a.number - b.number);
  });

  /** Рейтинги по агрегаторам для шапки */
  readonly ratings = computed(() => {
    return (this.media().aggregators ?? [])
      .filter(a => a.rating != null)
      .map(a => ({
      type: a.type,
      iconClass: this.iconClass(a.type),
      rating: a.rating
      }));
  });

  // ----- Актёры -----
  readonly cast = computed<ICastMember[]>(() => this.media().cast ?? []);

  // ----- Похожие -----
  readonly similarSeries = computed<IMedia[]>(() => this.similar().slice(0, 6));

  // ----- Прогресс -----
  readonly isWatched = computed(() => this.media().id ? this.progress.isMediaWatched(this.media().id!): false);

  /** Жанры: берём из Кинопоиска, если есть, иначе из IMDb */
  readonly genres = computed<string[]>(() => {
    const kp = this.media().aggregators?.find(a => a.type === AggregatorType.Kinopoisk);
    const imdb = this.media().aggregators?.find(a => a.type === AggregatorType.IMDB);
    return kp?.genres?.length ? kp.genres : (imdb?.genres ?? []);
  });

  /** Описание: приоритет — Кинопоиск, затем общее */
  readonly description = computed<string | null>(() => {
    const kp = this.media().aggregators?.find(a => a.type === AggregatorType.Kinopoisk);
    return kp?.description || this.media().description || null;
  });

  /** Годы показа сериала */
  readonly yearsLabel = computed(() => {
    const start = this.media().year;
    const end = this.media().seriesInfo?.endYear;
    return end && end !== start ? `${start}–${end}` : `${start}`;
  });
  
  isSeasonWatched(seasonNumber: number): boolean {
    return this.media().id ? this.progress.isSeasonWatched(this.media().id!, seasonNumber) : false;
  }

  toggleWatched(): void {
    if (this.media().id){
       this.progress.toggleMedia(this.media().id!);
    }
  }

  toggleSeason(seasonNumber: number): void {
    if (this.media().id){
    this.progress.toggleSeason(this.media().id!, seasonNumber);
    }
  }

  // ----- Хелперы -----
  seasonLabel(season: ISeasonInfo): string {
    const years = season.endYear && season.endYear !== season.year
      ? `${season.year}–${season.endYear}`
      : `${season.year}`;
    const episodes = season.episodes ? `${season.episodes} сер.` : '';
    return [years, episodes].filter(Boolean).join(' · ');
  }

  iconClass(type: AggregatorType): string {
    switch (type) {
      case AggregatorType.IMDB: return 'imdb-icon';
      case AggregatorType.Kinopoisk: return 'kinopoisk-icon';
      case AggregatorType.Letterboxd: return 'letterboxd-icon';
      default: return '';
    }
  }
  
  toggleSeasonDescription(number: number): void {
    this.$expandedSeasons.update(prev => {
      const next = new Set(prev);
      if (next.has(number)) next.delete(number);
      else next.add(number);
      return next;
    });
  }

  isSeasonExpanded(number: number): boolean {
    return this.$expandedSeasons().has(number);
  }

  readonly breadcrumbs = computed<IBreadcrumb[]>(() => {
    let user = this.auth.currentUser();
    if (user?.id){
      const baseLink = `/${user.id}/collection`;
      return [
        { label: 'Коллекция', link: baseLink },
        { label: 'Сериалы', link: baseLink, queryParams: { type: 1 } },
        { label: this.media().title },
      ];      
    }else{
      const baseLink = '/';
      return [
        { label: 'Главная', link: baseLink },
        { label: this.media().title }
      ];            
    }
  });
}
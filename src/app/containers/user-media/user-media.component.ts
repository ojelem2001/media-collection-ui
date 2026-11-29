import { Component, OnInit, inject, signal, computed, DestroyRef, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, of, shareReplay } from 'rxjs';
import { ThemeService } from '../../services/theme.service';

import { IMedia, IFilterOptions, DecadeFilter, MediaType } from '../../models';
import { DEFAULT_FILTER_OPTIONS } from '../../models/filter-options.interface';
import { FilterService } from '../../services/filter.service';
import { MediaApiService } from '../../services/media-api.service';
import { MediaFiltersComponent } from '../../components/media-filters/media-filters.component';
import { MediaListComponent } from '../../components/media-list/media-list.component';
import { HeadComponent } from '../../components/head-component/head-component.component';

@Component({
  selector: 'app-user-media',
  standalone: true,
  imports: [CommonModule, MediaFiltersComponent, MediaListComponent, HeadComponent],
  templateUrl: './user-media.component.html',
  styleUrls: ['./user-media.component.scss']
})
export class UserMediaComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private mediaService = inject(MediaApiService);
  private filterService = inject(FilterService);
  private themeService = inject(ThemeService);
  private platformId = inject(PLATFORM_ID);
  private destroyRef = inject(DestroyRef);

  readonly isBrowser = isPlatformBrowser(this.platformId);

  // Состояние
  readonly $loading = signal(false);
  readonly $error = signal<string | null>(null);
  readonly $allMedia = signal<IMedia[]>([]);
  
  // Фильтры - текущие значения
  readonly currentFilters = signal<IFilterOptions>({ ...DEFAULT_FILTER_OPTIONS });

  // Итоговый список с учётом фильтрации
  readonly filteredMedia = computed(() => {
    let result = this.$allMedia();
    const filters = this.currentFilters();

    if (filters.type) {
      result = result.filter(m => m.type === filters.type);
    }

  if (filters.genre) {
    result = this.filterService.filterByGenre(result, filters.genre);
  }

  if (filters.decades !== DecadeFilter.ALL) {
    result = this.filterService.filterByDecade(result, filters.decades);
  }

  if (filters.year) {
    result = result.filter(m => m.year === filters.year);
  }

  if (filters.searchQuery.trim()) {
    result = this.filterService.filterBySearch(result, filters.searchQuery);
  }

  return [...result].sort((a, b) =>
    a.title.toLowerCase().localeCompare(b.title.toLowerCase())
  );
});

  // userId из родительского маршрута
  get userId(): string | null {
    return this.route.parent?.snapshot.paramMap.get('userId') ?? null;
  }

  // Типы для шаблона
  readonly mediaType = MediaType;
  readonly decadeFilter = DecadeFilter;

  ngOnInit(): void {
    const userId = this.userId;
    if (!userId) {
      this.$error.set('Не найден пользователь');
      return;
    }

    this.loadMedia(userId);
  }

  private loadMedia(userId: string): void {
    this.$loading.set(true);
    this.$error.set(null);

    this.mediaService.getMedia(userId).pipe(
      catchError(() => {
        this.$error.set('Не удалось загрузить коллекцию');
        this.$loading.set(false);
        return of([]);
      }),
      shareReplay(1),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(media => {
      this.$allMedia.set(media);
      
      // Обновляем доступные опции для фильтров
      this.filterService.updateAvailableOptions({
        genres: this.filterService.getAvailableGenres(media),
        years: [...new Set(media.map(m => m.year).filter(y => !!y))].sort((a, b) => a - b)
      });
      
      this.$loading.set(false);
    });
  }

  onFiltersChanged(filters: IFilterOptions): void {
    this.currentFilters.set({ ...DEFAULT_FILTER_OPTIONS, ...filters });
  }

  resetFilters(): void {
    this.currentFilters.set(DEFAULT_FILTER_OPTIONS);
  }
}

import { Component, OnInit, inject, signal, computed, DestroyRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
import { IMedia, IFilterOptions, DecadeFilter, MediaType } from '../../models';
import { DEFAULT_FILTER_OPTIONS } from '../../models/filter-options.interface';
import { ISeasonCatalogItem } from '../../models/season-catalog-item.interface';
import { mediaToSeasonCatalogItems } from '../../utils/media-to-season-catalog-items.function';
import { FilterService } from '../../services/filter.service';
import { MediaApiService } from '../../services/media-api.service';
import { MediaFiltersComponent } from '../../components/media-filters/media-filters.component';
import { MediaListComponent } from '../../components/media-list/media-list.component';
import { normalizeGenre } from '../../utils/normalize-genre.function';

@Component({
  selector: 'app-user-catalog',
  standalone: true,
  imports: [CommonModule, MediaFiltersComponent, MediaListComponent],
  templateUrl: './user-catalog.component.html',
  styleUrls: ['./user-catalog.component.scss']
})
export class UserCatalogComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private mediaService = inject(MediaApiService);
  private filterService = inject(FilterService);
  private destroyRef = inject(DestroyRef);

  readonly $loading = signal(false);
  readonly $error = signal<string | null>(null);
  readonly $allMedia = signal<IMedia[]>([]);
  readonly currentFilters = signal<IFilterOptions>({ ...DEFAULT_FILTER_OPTIONS });

  /**
   * Ключевое: если выбран год — разворачиваем сериалы в сезоны.
   * Иначе показываем сериал одной карточкой.
   */
  readonly filteredCatalogItems = computed<ISeasonCatalogItem[]>(() => {
    const filters = this.currentFilters();
    const expandSeries = !!filters.year;
    let items = mediaToSeasonCatalogItems(this.$allMedia(), expandSeries);
    if (typeof filters.type === 'number') {
      items = items.filter(i => i.type === filters.type);
    }

    if (filters.genre) {
      items = items.filter(i => this.hasGenre(i.source, filters.genre));
    }

    if (filters.decades !== DecadeFilter.ALL) {
      items = items.filter(i => this.inDecade(i.year, filters.decades));
    }

    if (filters.year) {
      items = items.filter(i => i.year === filters.year);
    }

    if (filters.searchQuery.trim()) {
      const q = filters.searchQuery.toLowerCase();
      items = items.filter(i => i.displayTitle.toLowerCase().includes(q));
    }

    console.log('!!items=',items, ' expandSeries=',expandSeries);
    return items.sort((a, b) => a.displayTitle.localeCompare(b.displayTitle));
  });

  get userId(): string | null {
    return this.route.parent?.snapshot.paramMap.get('userId') ?? null;
  }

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
        return of([] as IMedia[]);
      }),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(media => {
      this.$allMedia.set(media);

      // Годы собираем С разворачиванием, чтобы годы сезонов попали в колесо
      const years = [
        ...new Set(
          mediaToSeasonCatalogItems(media, true)
            .map(i => i.year)
            .filter((y): y is number => !!y)
        )
      ].sort((a, b) => a - b);

      this.filterService.updateAvailableOptions({
        genres: this.filterService.getAvailableGenres(media),
        years
      });

      this.$loading.set(false);
    });
  }

  onFiltersChanged(filters: IFilterOptions): void {
    this.currentFilters.set({ ...DEFAULT_FILTER_OPTIONS, ...filters });
  }

  private hasGenre(media: IMedia, genre: string): boolean {
    const target = normalizeGenre(genre);
    return (media.aggregators ?? []).some(a =>
      (a.genres ?? []).some(g => normalizeGenre(g) === target)
    );
  }

  private inDecade(year: number, decade: DecadeFilter): boolean {
    if (decade === DecadeFilter.ALL) return true;
    const base = parseInt(String(decade).slice(0, 4), 10);
    return !isNaN(base) && year >= base && year < base + 10;
  }
}
import { Component, OnInit, inject, signal, computed, DestroyRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
import { IMedia } from '../../models/media.interface';
import { IFilterOptions } from '../../models/filter-options.interface';
import { DecadeFilter } from '../../models/decade.enum';
import { MediaType } from '../../models/media.enum';
import { ISeasonCatalogItem } from '../../models/season-catalog-item.interface';
import { mediaToSeasonCatalogItems } from '../../utils/media-to-season-catalog-items.function';
import { FilterService } from '../../services/filter.service';
import { MediaApiService } from '../../services/media-api.service';
import { MediaFiltersComponent } from '../../components/user-catalog/media-filters/media-filters.component';
import { MediaListComponent } from '../../components/user-catalog/media-list/media-list.component';
import { MediaSidebarComponent } from '../../components/user-catalog/media-sidebar/media-sidebar.component';
import { normalizeGenre } from '../../utils/normalize-genre.function';
import { DEFAULT_FILTER_OPTIONS } from './user-catalog.config';

@Component({
  selector: 'app-user-catalog',
  standalone: true,
  imports: [CommonModule, MediaFiltersComponent, MediaListComponent, MediaSidebarComponent],
  templateUrl: './user-catalog.component.html',
  styleUrls: ['./user-catalog.component.scss'],
})
export class UserCatalogComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private mediaService = inject(MediaApiService);
  private filterService = inject(FilterService);
  private destroyRef = inject(DestroyRef);

  readonly $loading = signal(false);
  readonly $error = signal<string | null>(null);
  readonly $allMedia = signal<IMedia[]>([]);

  /** Единственный источник правды по фильтрам */
  readonly currentFilters = signal<IFilterOptions>({ ...DEFAULT_FILTER_OPTIONS });

  /** Доступные жанры и годы — для дочерних компонентов */
  readonly $availableGenres = signal<string[]>([]);
  readonly $availableYears = signal<number[]>([]);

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
      items = items.filter(i => {
        const title = i.displayTitle.toLowerCase();
        const original = (i.source.originalTitle ?? '').toLowerCase();
        return title.includes(q) || original.includes(q);
      });
    }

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

    // 1. Слушаем URL — источник истины при загрузке/навигации
    this.route.queryParamMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(params => {
        this.applyFromQuery(params);
      });

    this.loadMedia(userId);
  }

  // ==================== ЗАГРУЗКА ====================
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

      const years = [
        ...new Set(
          mediaToSeasonCatalogItems(media, true)
            .map(i => i.year)
            .filter((y): y is number => !!y)
        ),
      ].sort((a, b) => a - b);

      this.$availableGenres.set(this.filterService.getAvailableGenres(media));
      this.$availableYears.set(years);

      this.$loading.set(false);
    });
  }

  // ==================== СОБЫТИЯ ОТ ДОЧЕРНИХ ====================
  onFiltersChange(filters: IFilterOptions): void {
    this.currentFilters.set(filters);
    this.syncQueryFromState();
  }

  onReset(): void {
    this.currentFilters.set({ ...DEFAULT_FILTER_OPTIONS });
    this.syncQueryFromState();
  }

  // ==================== URL ====================
  private applyFromQuery(params: ParamMap): void {
    const next: IFilterOptions = { ...DEFAULT_FILTER_OPTIONS };

    const qType = params.get('type');
    if (qType != null) {
      const num = Number(qType);
      if (num === MediaType.Movie || num === MediaType.Series) {
        next.type = num;
      }
    }

    const qGenre = params.get('genre');
    if (qGenre != null) next.genre = qGenre;

    const qSearch = params.get('q');
    if (qSearch != null) next.searchQuery = qSearch;

    const qDecade = params.get('decade');
    if (qDecade != null && Object.values(DecadeFilter).includes(qDecade as DecadeFilter)) {
      next.decades = qDecade as DecadeFilter;
    }

    const qYear = params.get('year');
    if (qYear != null) {
      const y = Number(qYear);
      if (!isNaN(y)) next.year = y;
    }

    this.currentFilters.set(next);
  }

  private syncQueryFromState(): void {
    const f = this.currentFilters();
    const raw: Record<string, string | number | null> = {
      type: typeof f.type === 'number' ? f.type : null,
      genre: f.genre || null,
      year: f.year ?? null,
      decade: f.decades !== DecadeFilter.ALL ? f.decades : null,
      q: f.searchQuery.trim() || null,
    };

    const cleaned: Record<string, string | number> = {};
    for (const [k, v] of Object.entries(raw)) {
      if (v !== null && v !== undefined && v !== '') cleaned[k] = v;
    }

    const current = this.route.snapshot.queryParamMap;
    let same = current.keys.length === Object.keys(cleaned).length;
    if (same) {
      for (const [k, v] of Object.entries(cleaned)) {
        if (current.get(k) !== String(v)) { same = false; break; }
      }
    }
    if (same) return;

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: cleaned,
      replaceUrl: true,
    });
  }

  // ==================== ФИЛЬТРАЦИЯ ====================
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
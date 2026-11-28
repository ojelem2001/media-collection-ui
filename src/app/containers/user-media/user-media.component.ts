// components/pick-yourself/pick-yourself.component.ts
import {
  Component, OnInit, inject, signal, computed, DestroyRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';

import { MediaService, FilterService } from '../../services';
import { IMedia } from '../../models/media.interface';
import { MediaType } from '../../models/media.enum';
import { DecadeFilter } from '../../models/decade.enum';
import { AggregatorType } from '../../models/aggregator.enum';
import { MediaFiltersComponent } from '../../components/media-filters/media-filters.component';

@Component({
  selector: 'app-user-media',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, MediaFiltersComponent ],
  templateUrl: './user-media.component.html',
  styleUrls: ['./user-media.component.scss']
})
export class UserMediaComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private mediaService = inject(MediaService);
  private filterService = inject(FilterService);
  private destroyRef = inject(DestroyRef);

  // ---------- Состояние ----------
  readonly $loading = signal(false);
  readonly $error = signal<string | null>(null);
  readonly $allMedia = signal<IMedia[]>([]);

  // Фильтры
  readonly $searchQuery = signal('');
  readonly $selectedType = signal<MediaType | ''>('');
  readonly $selectedGenre = signal('');
  readonly $selectedDecade = signal<DecadeFilter>(DecadeFilter.ALL);

  // Доступные опции из FilterService
  readonly $availableGenres = signal<string[]>([]);
  readonly $availableYears = signal<number[]>([]);

  // Десятилетия для колеса
  readonly decades = [
    DecadeFilter.ALL, DecadeFilter.Y1950, DecadeFilter.Y1960,
    DecadeFilter.Y1970, DecadeFilter.Y1980, DecadeFilter.Y1990,
    DecadeFilter.Y2000, DecadeFilter.Y2010, DecadeFilter.Y2020
  ];

  readonly mediaType = MediaType;
  readonly decadeFilter = DecadeFilter;
  readonly aggregatorType = AggregatorType;

  // Итоговый список
  readonly $filtered = computed(() => {
    let result = this.$allMedia();

    const type = this.$selectedType();
    if (type) {
      result = result.filter(m => m.type === type);
    }

    const genre = this.$selectedGenre();
    if (genre) {
      result = this.filterService.filterByGenre(result, genre);
    }

    const decade = this.$selectedDecade();
    if (decade !== DecadeFilter.ALL) {
      result = this.filterService.filterByDecade(result, decade);
    }

    const query = this.$searchQuery().trim();
    if (query) {
      result = this.filterService.filterBySearch(result, query);
    }

    return [...result].sort((a, b) =>
      a.title.toLowerCase().localeCompare(b.title.toLowerCase())
    );
  });

  readonly $hasFilters = computed(() =>
    !!this.$searchQuery().trim() ||
    !!this.$selectedType() ||
    !!this.$selectedGenre() ||
    this.$selectedDecade() !== DecadeFilter.ALL
  );

  // userId из родительского маршрута
  get userId(): string | null {
    return this.route.parent?.snapshot.paramMap.get('userId') ?? null;
  }

  // ---------- Жизненный цикл ----------
  ngOnInit(): void {
    const userId = this.userId;
    if (!userId) {
      this.$error.set('Не найден пользователь');
      return;
    }

    this.$loading.set(true);
    this.$error.set(null);

    this.mediaService
      .getMedia(userId)
      .pipe(
        catchError(() => {
          this.$error.set('Не удалось загрузить коллекцию');
          this.$loading.set(false);
          return of([]);
        }),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(media => {
        this.$allMedia.set(media);
        this.$loading.set(false);
      });

    // Доступные жанры/годы
    this.filterService.availableOptions$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(options => {
        this.$availableGenres.set(options.genres);
        this.$availableYears.set(options.years);
      });
  }

  // ---------- Действия ----------
  setType(type: MediaType | ''): void {
    this.$selectedType.set(type);
  }

  setDecade(decade: DecadeFilter): void {
    this.$selectedDecade.set(decade);
  }

  resetFilters(): void {
    this.$searchQuery.set('');
    this.$selectedType.set('');
    this.$selectedGenre.set('');
    this.$selectedDecade.set(DecadeFilter.ALL);
  }

  trackById = (_: number, m: IMedia) => m.id;
}
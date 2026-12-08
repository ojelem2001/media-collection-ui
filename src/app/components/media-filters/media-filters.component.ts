import {
  Component,
  Output,
  EventEmitter,
  OnInit,
  DestroyRef,
  inject,
  Input,
  HostListener,
} from '@angular/core';
import { IFilterOptions } from '../../models/filter-options.interface';
import { DecadeFilter } from '../../models/decade.enum';
import { MediaType } from '../../models/media.enum';
import { FilterService } from '../../services/filter.service';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import {
  findAdjacentYear,
  yearsInDecade,
  findNextNonEmptyDecade,
  firstNonEmptyDecade,
  lastNonEmptyDecade,
} from '../../utils/year-navigation.function';

@Component({
  selector: 'app-media-filters',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './media-filters.component.html',
  styleUrls: ['./media-filters.component.scss'],
})
export class MediaFiltersComponent implements OnInit {
  @Input() compact = false;
  @Output() filterChange = new EventEmitter<IFilterOptions>();

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);
  private filterService = inject(FilterService);

  selectedGenre = '';
  selectedDecade: DecadeFilter = DecadeFilter.ALL;
  selectedYear: number | null = null;
  selectedType: MediaType | '' = '';
  searchQuery = '';

  availableGenres: string[] = [];
  availableYears: number[] = [];
  decadeFilters: DecadeFilter[] = Object.values(DecadeFilter);
  decadeYears: number[] = [];

  readonly mediaType = MediaType;
  readonly decadeFilter = DecadeFilter;

  ngOnInit(): void {
    this.filterService.availableOptions$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(options => {
        this.availableGenres = options.genres ?? [];
        this.availableYears = options.years ?? [];
        this.recalcDecadeYears();

        // Если выбранный год пропал из availableYears — сбросить
        if (this.selectedYear != null && !this.availableYears.includes(this.selectedYear)) {
          this.selectedYear = null;
        }
        // Если выбранная декада стала пустой — вернуться в ALL
        if (
          this.selectedDecade !== DecadeFilter.ALL &&
          this.decadeYears.length === 0
        ) {
          this.selectedDecade = DecadeFilter.ALL;
        }
      });

    this.route.queryParamMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(params => {
        const changed = this.applyFromQuery(params);
        if (changed) {
          this.emitFilters();
          // Нормализуем URL (убираем невалидный year и т.п.)
          this.syncQueryFromState();
        }
      });
  }

  // ==================== КЛАВИАТУРА ====================
  @HostListener('document:keydown', ['$event'])
  onDocumentKeydown(event: KeyboardEvent): void {
    const target = event.target as HTMLElement | null;
    if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.navigateYear(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.navigateYear(-1);
    }
  }

  // ==================== СТРЕЛКИ ====================
  navigateYear(direction: -1 | 1): void {
    if (!this.availableYears.length) return;

    // Случай ALL — выбираем первую/последнюю непустую декаду + год
    if (this.selectedDecade === DecadeFilter.ALL) {
      const target =
        direction > 0
          ? firstNonEmptyDecade(this.decadeFilters, this.availableYears)
          : lastNonEmptyDecade(this.decadeFilters, this.availableYears);

      if (!target) return;

      this.selectedDecade = target;
      this.recalcDecadeYears();
      if (!this.decadeYears.length) return;

      this.selectedYear =
        direction > 0
          ? this.decadeYears[0]
          : this.decadeYears[this.decadeYears.length - 1];

      this.applyFilters();
      return;
    }

    // Декада выбрана
    if (!this.decadeYears.length) return;

    if (this.selectedYear == null) {
      this.selectedYear =
        direction > 0
          ? this.decadeYears[0]
          : this.decadeYears[this.decadeYears.length - 1];
      this.applyFilters();
      return;
    }

    const next = findAdjacentYear(this.decadeYears, this.selectedYear, direction);
    if (next != null) {
      this.selectedYear = next;
      this.applyFilters();
      return;
    }

    // Граница декады — переключаем на соседнюю непустую (с заворотом)
    const nextDecade = findNextNonEmptyDecade(
      this.decadeFilters,
      this.selectedDecade,
      direction,
      this.availableYears
    );
    if (!nextDecade) return;

    this.selectedDecade = nextDecade;
    this.recalcDecadeYears();
    if (!this.decadeYears.length) return;

    this.selectedYear =
      direction > 0
        ? this.decadeYears[0]
        : this.decadeYears[this.decadeYears.length - 1];

    this.applyFilters();
  }

  // ==================== КЛИКИ ====================
  onDecadeChange(decade: DecadeFilter): void {
    this.selectedDecade = decade;
    this.selectedYear = null;   // всегда сбрасываем
    this.recalcDecadeYears();
    this.applyFilters();
  }

  selectYear(year: number): void {
    this.selectedYear = this.selectedYear === year ? null : year;
    this.applyFilters();
  }

  resetFilters(): void {
    this.searchQuery = '';
    this.selectedGenre = '';
    this.selectedDecade = DecadeFilter.ALL;
    this.selectedYear = null;
    this.selectedType = '';
    this.decadeYears = [];
    this.applyFilters();
  }

  // ==================== ВНУТРЕННЕЕ ====================
  private recalcDecadeYears(): void {
    this.decadeYears = yearsInDecade(this.selectedDecade, this.availableYears);
  }

  private emitFilters(): void {
    this.filterChange.emit({
      genre: this.selectedGenre,
      decades: this.selectedDecade,
      searchQuery: this.searchQuery.trim(),
      year: this.selectedYear,
      type: this.selectedType === '' ? '' : Number(this.selectedType),
    });
  }

  /** Публичный метод: применяет фильтры + пишет URL. Используется из шаблона (input/select). */
  applyFilters(): void {
    this.emitFilters();
    this.syncQueryFromState();
  }

  // ==================== URL ====================
  private applyFromQuery(params: ParamMap): boolean {
    let changed = false;

    // type
    const qType = params.get('type');
    if (qType != null) {
      const num = Number(qType);
      if (num === MediaType.Movie || num === MediaType.Series) {
        if (this.selectedType !== num) { this.selectedType = num; changed = true; }
      }
    } else if (this.selectedType !== '') {
      this.selectedType = '';
      changed = true;
    }

    // genre
    const qGenre = params.get('genre');
    if (qGenre != null) {
      if (this.selectedGenre !== qGenre) { this.selectedGenre = qGenre; changed = true; }
    } else if (this.selectedGenre !== '') {
      this.selectedGenre = '';
      changed = true;
    }

    // q
    const qSearch = params.get('q');
    if (qSearch != null) {
      if (this.searchQuery !== qSearch) { this.searchQuery = qSearch; changed = true; }
    } else if (this.searchQuery !== '') {
      this.searchQuery = '';
      changed = true;
    }

    // decade
    const qDecade = params.get('decade');
    let nextDecade: DecadeFilter = DecadeFilter.ALL;
    if (qDecade != null && Object.values(DecadeFilter).includes(qDecade as DecadeFilter)) {
      nextDecade = qDecade as DecadeFilter;
    }
    if (this.selectedDecade !== nextDecade) {
      this.selectedDecade = nextDecade;
      this.recalcDecadeYears();
      changed = true;
    } else {
      // даже если не изменилась — decadeYears должен быть актуален
      this.recalcDecadeYears();
    }

    // year (после decade — стратегия B: декада побеждает)
    const qYear = params.get('year');
    let nextYear: number | null = null;
    if (qYear != null) {
      const y = Number(qYear);
      if (!isNaN(y)) nextYear = y;
    }

    if (nextYear != null) {
      const valid =
        this.selectedDecade === DecadeFilter.ALL
          ? this.availableYears.includes(nextYear)
          : this.decadeYears.includes(nextYear);

      if (!valid) nextYear = null;   // стратегия B
    }

    if (this.selectedYear !== nextYear) {
      this.selectedYear = nextYear;
      changed = true;
    }

    return changed;
  }

  private syncQueryFromState(): void {
    const raw: Record<string, string | number | null> = {
      type: this.selectedType === '' ? null : this.selectedType,
      genre: this.selectedGenre || null,
      year: this.selectedYear ?? null,
      decade:
        this.selectedDecade !== DecadeFilter.ALL ? this.selectedDecade : null,
      q: this.searchQuery.trim() || null,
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
}
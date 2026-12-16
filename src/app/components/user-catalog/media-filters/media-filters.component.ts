import {
  Component,
  Output,
  EventEmitter,
  Input,
  HostListener,
} from '@angular/core';
import { IFilterOptions } from '../../../models/filter-options.interface';
import { DecadeFilter } from '../../../models/decade.enum';
import {
  findAdjacentYear,
  yearsInDecade,
  findNextNonEmptyDecade,
  firstNonEmptyDecade,
  lastNonEmptyDecade,
} from '../../../utils/year-navigation.function';

@Component({
  selector: 'app-media-filters',
  standalone: true,
  imports: [],
  templateUrl: './media-filters.component.html',
  styleUrls: ['./media-filters.component.scss'],
})
export class MediaFiltersComponent {
  @Input() compact = false;
  @Input({ required: true }) filters!: IFilterOptions;
  @Input() availableYears: number[] = [];

  @Output() filtersChange = new EventEmitter<IFilterOptions>();

  readonly decadeFilters: DecadeFilter[] = Object.values(DecadeFilter);
  readonly decadeFilter = DecadeFilter;

  // ==================== ЧТЕНИЕ ====================
  get selectedDecade(): DecadeFilter { return this.filters.decades; }
  get selectedYear(): number | null { return this.filters.year; }

  /** ВАЖНО: геттер, а не computed — иначе не реагирует на смену @Input filters */
  get decadeYears(): number[] {
    return yearsInDecade(this.selectedDecade, this.availableYears);
  }

  // ==================== КЛИКИ ====================
  onDecadeChange(decade: DecadeFilter): void {
    this.emit({ ...this.filters, decades: decade, year: null });
  }

  selectYear(year: number): void {
    this.emit({
      ...this.filters,
      year: this.selectedYear === year ? null : year,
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

  navigateYear(direction: -1 | 1): void {
    if (!this.availableYears.length) return;

    const decade = this.selectedDecade;

    if (decade === DecadeFilter.ALL) {
      const target =
        direction > 0
          ? firstNonEmptyDecade(this.decadeFilters, this.availableYears)
          : lastNonEmptyDecade(this.decadeFilters, this.availableYears);
      if (!target) return;

      const years = yearsInDecade(target, this.availableYears);
      if (!years.length) return;

      this.emit({
        ...this.filters,
        decades: target,
        year: direction > 0 ? years[0] : years[years.length - 1],
      });
      return;
    }

    const years = this.decadeYears;
    if (!years.length) return;

    if (this.selectedYear == null) {
      this.emit({
        ...this.filters,
        year: direction > 0 ? years[0] : years[years.length - 1],
      });
      return;
    }

    const next = findAdjacentYear(years, this.selectedYear, direction);
    if (next != null) {
      this.emit({ ...this.filters, year: next });
      return;
    }

    const nextDecade = findNextNonEmptyDecade(
      this.decadeFilters,
      decade,
      direction,
      this.availableYears
    );
    if (!nextDecade) return;

    const nextYears = yearsInDecade(nextDecade, this.availableYears);
    if (!nextYears.length) return;

    this.emit({
      ...this.filters,
      decades: nextDecade,
      year: direction > 0 ? nextYears[0] : nextYears[nextYears.length - 1],
    });
  }

  private emit(next: IFilterOptions): void {
    this.filtersChange.emit(next);
  }
}
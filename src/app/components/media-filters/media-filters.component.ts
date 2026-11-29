import { Component, Output, EventEmitter, OnInit, DestroyRef, inject, Input } from '@angular/core';
import { IFilterOptions } from '../../models/filter-options.interface';
import { DecadeFilter } from '../../models/decade.enum';
import { MediaType } from '../../models/media.enum';
import { FilterService } from '../../services/filter.service';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-media-filters',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './media-filters.component.html',
  styleUrls: ['./media-filters.component.scss']
})
export class MediaFiltersComponent implements OnInit {
  @Input() compact = false;
  @Output() filterChange = new EventEmitter<IFilterOptions>();

  selectedGenre = '';
  selectedDecade = DecadeFilter.ALL;
  selectedYear: number | null = null;
  selectedType: MediaType | '' = '';
  searchQuery = '';

  availableGenres: string[] = [];
  availableYears: number[] = [];
  decadeFilters = Object.values(DecadeFilter);
  decadeYears: number[] = [];

  readonly mediaType = MediaType;
  readonly decadeFilter = DecadeFilter;

  private destroyRef = inject(DestroyRef);
  private filterService = inject(FilterService);

  ngOnInit(): void {
    this.filterService.availableOptions$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(options => {
        this.availableGenres = options.genres ?? [];
        this.availableYears = options.years ?? [];
        this.recalcDecadeYears();
      });
  }

  onDecadeChange(): void {
    this.selectedYear = null;
    this.recalcDecadeYears();
    this.applyFilters();
  }

  selectYear(year: number): void {
    this.selectedYear = this.selectedYear === year ? null : year;
    this.applyFilters();
  }

  private recalcDecadeYears(): void {
    if (this.selectedDecade === DecadeFilter.ALL) {
      this.decadeYears = [];
      return;
    }
    const base = parseInt(String(this.selectedDecade).slice(0, 4), 10);
    if (isNaN(base)) {
      this.decadeYears = [];
      return;
    }
    this.decadeYears = Array.from({ length: 10 }, (_, i) => base + i)
      .filter(y => this.availableYears.includes(y));
  }

  applyFilters(): void {
    this.filterChange.emit({
      genre: this.selectedGenre,
      decades: this.selectedDecade,
      searchQuery: this.searchQuery.trim(),
      year: this.selectedYear,
      type: this.selectedType
    });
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
}
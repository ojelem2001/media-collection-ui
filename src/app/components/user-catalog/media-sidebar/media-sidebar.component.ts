import { Component, Output, EventEmitter, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IFilterOptions } from '../../../models/filter-options.interface';
import { MediaType } from '../../../models/media.enum';

@Component({
  selector: 'app-media-sidebar',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './media-sidebar.component.html',
  styleUrls: ['./media-sidebar.component.scss'],
})
export class MediaSidebarComponent {
  @Input() compact = false;
  @Input({ required: true }) filters!: IFilterOptions;
  @Input() availableGenres: string[] = [];

  @Output() filtersChange = new EventEmitter<IFilterOptions>();
  @Output() reset = new EventEmitter<void>();

  readonly mediaType = MediaType;

  // ==================== ЧТЕНИЕ ====================
  get selectedGenre(): string { return this.filters.genre; }
  get selectedType(): MediaType | '' { return this.filters.type; }
  get searchQuery(): string { return this.filters.searchQuery; }

  // ==================== ЗАПИСЬ ====================
  onSearchInput(value: string): void {
    this.emit({ ...this.filters, searchQuery: value });
  }

  onTypeChange(value: MediaType | ''): void {
    this.emit({ ...this.filters, type: value });
  }

  onGenreChange(value: string): void {
    this.emit({ ...this.filters, genre: value });
  }

  onReset(): void {
    this.reset.emit();
  }

  private emit(next: IFilterOptions): void {
    this.filtersChange.emit(next);
  }
}
import { Component, computed, input, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ISeasonCatalogItem } from '../../../models/season-catalog-item.interface';
import { MediaItemComponent } from '../media-item/media-item.component';

@Component({
  selector: 'app-media-list',
  standalone: true,
  imports: [MediaItemComponent, RouterLink],
  templateUrl: './media-list.component.html',
  styleUrls: ['./media-list.component.scss']
})
export class MediaListComponent {
  @Input() userId: string | null = null;

  $items = input.required<ISeasonCatalogItem[]>({ alias: 'items' });

  readonly $sorted = computed(() =>
    [...this.$items()].sort((a, b) =>
      a.displayTitle.toLowerCase().localeCompare(b.displayTitle.toLowerCase())
    )
  );
}
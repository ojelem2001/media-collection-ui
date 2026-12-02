import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { IMedia } from '../../models/media.interface';
import { ISeasonCatalogItem } from '../../models/season-catalog-item.interface';
import { MEDIA_MOCKS } from '../../models/mocks/media.mocks';
import { MediaItemComponent } from '../../components/media-item/media-item.component';
import { DEMO_CONFIG } from '../../config/demo.config';
import { mediaToSeasonCatalogItem } from '../../utils/media-to-season-catalog-item.function';

@Component({
  selector: 'app-showcase',
  standalone: true,
  imports: [RouterLink, MediaItemComponent],
  templateUrl: './showcase.component.html',
  styleUrls: ['./showcase.component.scss']
})
export class ShowcaseComponent implements OnInit {
  readonly $heroPosters = signal<IMedia[]>([]);
  readonly $showcaseItems = signal<ISeasonCatalogItem[]>([]);

  constructor(private router: Router) {}

  ngOnInit(): void {
    const withPoster = MEDIA_MOCKS.filter(m => !!m.posterUrl);
    const shuffled = this.shuffle([...withPoster]);

    this.$heroPosters.set(shuffled.slice(0, 4));

    // Оборачиваем IMedia в ISeasonCatalogItem — без разворачивания сезонов
    this.$showcaseItems.set(
      shuffled.slice(0, 18).map(mediaToSeasonCatalogItem)
    );
  }

  goToDemo(): void {
    const ids = DEMO_CONFIG.userIds;
    if (!ids.length) {
      this.router.navigate(['/register']);
      return;
    }
    const userId = DEMO_CONFIG.pickRandom
      ? ids[Math.floor(Math.random() * ids.length)]
      : ids[0];
    this.router.navigate([`/${userId}`]);
  }

  private shuffle<T>(arr: T[]): T[] {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
}
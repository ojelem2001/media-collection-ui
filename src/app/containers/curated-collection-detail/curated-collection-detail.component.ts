import {
  Component, OnInit, inject, signal, DestroyRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
import { MediaApiService } from '../../services/media-api.service';
import { ICuratedCollection } from '../../models/curated-collection.interface';
import { ICuratedCollectionItems } from '../../models/curated-collection-items.interface';
import { AggregatorType } from '../../models/aggregator.enum';

@Component({
  selector: 'app-curated-collection-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './curated-collection-detail.component.html',
  styleUrls: ['./curated-collection-detail.component.scss'],
})
export class CuratedCollectionDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private curatedService = inject(MediaApiService);
  private destroyRef = inject(DestroyRef);

  readonly $loading = signal(false);
  readonly $error = signal<string | null>(null);
  readonly $collectionId = signal<string | null>(null);
  readonly $collection = signal<ICuratedCollection | null>(null);
  readonly $items = signal<ICuratedCollectionItems['items']>([]);

  readonly aggregatorType = AggregatorType;

  ngOnInit(): void {
    const collectionId = this.route.snapshot.paramMap.get('collectionId');
    if (!collectionId) {
      this.$error.set('Некорректный адрес подборки');
      return;
    }
    this.$collectionId.set(collectionId);
    this.load(collectionId);
  }

  private load(collectionId: string): void {
    this.$loading.set(true);
    this.$error.set(null);

    this.curatedService.getCollectionItems(collectionId)
      .pipe(
        catchError((err) => {
          this.$error.set(err?.message || 'Не удалось загрузить подборку');
          return of({ collectionId, items: [] } as ICuratedCollectionItems);
        }),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((items) => {
        this.$items.set(items.items ?? []);
        this.$loading.set(false);
      });

    this.curatedService.getCuratedMedia()
      .pipe(
        catchError(() => of([] as ICuratedCollection[])),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((list) => {
        const found = list.find(c => c.id === collectionId) ?? null;
        this.$collection.set(found);
      });
  }

  backToList(): void {
    this.router.navigate(['/recommendations']);
  }

  trackById = (_: number, m: { id: string }) => m.id;
}
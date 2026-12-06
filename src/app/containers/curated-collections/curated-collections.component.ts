
import {
  Component, OnInit, inject, signal, effect, DestroyRef, computed
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, of, map, forkJoin, Observable } from 'rxjs';
import { MediaApiService } from '../../services/media-api.service';
import { DEMO_CONFIG } from '../../config/demo.config';
import { ICuratedCollection } from '../../models/curated-collection.interface';
import { ICuratedCollectionItems } from '../../models/curated-collection-items.interface';
import { AggregatorType } from '../../models/aggregator.enum';

@Component({
  selector: 'app-curated-collections',
  standalone: true,
  imports: [CommonModule, RouterLink ],
  templateUrl: './curated-collections.component.html',
  styleUrls: ['./curated-collections.component.scss']
})
export class CuratedCollectionsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private curatedService = inject(MediaApiService);
  private destroyRef = inject(DestroyRef);

  readonly $loadingList = signal(false);
  readonly $loadingItems = signal(false);
  readonly $error = signal<string | null>(null);

  readonly $userId = signal<string | null>(null);
  readonly $collections = signal<ICuratedCollection[]>([]);
  readonly $activeId = signal<string | null>(null);
  readonly $activeItems = signal<ICuratedCollectionItems | null>(null);
  readonly $activeCollection = computed(() =>
    this.$collections().find(c => c.id === this.$activeId()) ?? null
  );

  // кэш постеров по подборке: { [collectionId]: string[] }
  readonly postersByCollection = signal<Record<string, string[]>>({});
 
  readonly aggregatorType = AggregatorType;
get userId(): string | null {
  return this.route.parent?.snapshot.paramMap.get('userId')
      ?? this.route.snapshot.paramMap.get('userId')
      ?? null;
}

get isGuest(): boolean {
  return this.route.snapshot.data['guest'] === true;
}
  constructor() {
    effect((onCleanup) => {
      const id = this.$userId();
      if (!id) return;

      this.$loadingList.set(true);
      this.$error.set(null);

      const sub = this.curatedService.getCuratedMedia(id)
        .pipe(
          catchError((err) => {
            this.$error.set(err?.message || 'Ошибка загрузки');
            this.$loadingList.set(false);
            return of([] as ICuratedCollection[]);
          })
        )
        .subscribe((data) => {
          this.$collections.set(data);
          this.$loadingList.set(false);
          this.loadPostersForAll(id, data);
        });

      onCleanup(() => sub.unsubscribe());
    });
  }

  ngOnInit(): void {
   const id = this.userId;
  if (id) {
    this.$userId.set(id);
  } else if (this.isGuest) {
    // Гостевой режим: берём демо-пользователя из конфига
    const demoId = DEMO_CONFIG.userIds[0];
    if (demoId) this.$userId.set(demoId);
  }
  }

  // Подгружаем постеры для превью всех подборок параллельно
  private loadPostersForAll(userId: string, collections: ICuratedCollection[]): void {
    const requests: Observable<{ id: string; posters: string[] }>[] = collections.map(c =>
      this.curatedService.getCollectionItems(userId, c.id).pipe(
        map(items => ({
          id: c.id,
          posters: (items.items || []).map(m => m.posterUrl).filter(Boolean).slice(0, 4)
        })),
        catchError(() => of({ id: c.id, posters: [] }))
      )
    );

    if (requests.length === 0) return;

    forkJoin(requests)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(results => {
        const map: Record<string, string[]> = {};
        results.forEach(r => { map[r.id] = r.posters; });
        this.postersByCollection.set(map);
      });
  }

  openCollection(id: string): void {
    const userId = this.userId;
    if (!userId) return;

    this.$activeId.set(id);
    this.$activeItems.set(null);
    this.$loadingItems.set(true);

    this.curatedService.getCollectionItems(userId, id)
      .pipe(
        catchError(() => {
          this.$error.set('Не удалось загрузить позиции подборки');
          this.$loadingItems.set(false);
          return of({ collectionId: id, items: [] });
        }),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(items => {
        this.$activeItems.set(items);
        this.$loadingItems.set(false);
        // обновляем кэш постеров
        this.postersByCollection.update(prev => ({
          ...prev,
          [id]: (items.items || []).map(m => m.posterUrl).filter(Boolean).slice(0, 4)
        }));
        if (typeof window !== 'undefined') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
  }

  backToList(): void {
    this.$activeId.set(null);
    this.$activeItems.set(null);
    this.$error.set(null);
  }

  trackById = (_: number, c: ICuratedCollection) => c.id;
  trackItemById = (_: number, m: { id: string }) => m.id;
}
import {
  Component, OnInit, inject, signal, effect, DestroyRef, computed
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, of, BehaviorSubject, filter, switchMap, Observable, map } from 'rxjs';
import {  MediaService } from '../../services/media-api.service';
import { ICuratedCollection } from '../../models/curated-collection.interface';
import { ICuratedCollectionItems } from '../../models/curated-collection-items.interface';
import { AggregatorType } from '../../models/aggregator.enum';

@Component({
  selector: 'app-curated-collections',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './curated-collections.component.html',
  styleUrls: ['./curated-collections.component.scss']
})
export class CuratedCollectionsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private curatedService = inject(MediaService);
  private destroyRef = inject(DestroyRef);

  // ---------- Состояние ----------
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
  userId: string | undefined;

  readonly aggregatorType = AggregatorType;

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
          return [];
        })
      )
      .subscribe((data) => {
        this.$collections.set(data);
        this.$loadingList.set(false);
      });

    // Аналог switchMap: отменяет старый запрос при смене userId
    onCleanup(() => sub.unsubscribe());
  });
}
  // ---------- Жизненный цикл ----------
  ngOnInit(): void {
  this.route.paramMap
    .pipe(
      map((x) => x.get('userId')),
      takeUntilDestroyed(this.destroyRef)
    )
    .subscribe((id) => this.$userId.set(id));
  }

  // ---------- Действия ----------
  openCollection(id: string): void {
    const userId = this.userId;
    if (!userId) return;

    this.$activeId.set(id);
    this.$activeItems.set(null);
    this.$loadingItems.set(true);

    this.curatedService
      .getCollectionItems(userId, id)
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
        // скролл к началу детали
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

  // ---------- Хелперы для шаблона ----------
  trackById = (_: number, c: ICuratedCollection) => c.id;
  trackItemById = (_: number, m: { id: string }) => m.id;
}
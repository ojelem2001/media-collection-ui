import {
  Component, OnInit, inject, signal, DestroyRef, HostListener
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

  /** Все подборки — нужны для навигации стрелками */
  private readonly $allCollections = signal<ICuratedCollection[]>([]);

  readonly aggregatorType = AggregatorType;

  ngOnInit(): void {
    // Реактивно: при смене :collectionId (стрелки, «Назад») — перезагружаем
    this.route.paramMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(params => {
        const id = params.get('collectionId');
        if (!id) {
          this.$error.set('Некорректный адрес подборки');
          return;
        }
        this.$collectionId.set(id);
        this.load(id);
      });

    // Список всех подборок — один раз, для prev/next
    this.curatedService.getCuratedMedia()
      .pipe(
        catchError(() => of([] as ICuratedCollection[])),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(list => this.$allCollections.set(list));
  }

  private load(collectionId: string): void {
    this.$loading.set(true);
    this.$error.set(null);
    this.$collection.set(null);
    this.$items.set([]);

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
        this.$allCollections.set(list);
        const found = list.find(c => c.id === collectionId) ?? null;
        this.$collection.set(found);
      });
  }

  // ==================== СТРЕЛКИ ====================
  @HostListener('document:keydown', ['$event'])
  onDocumentKeydown(event: KeyboardEvent): void {
    const target = event.target as HTMLElement | null;
    if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.navigateCollection(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.navigateCollection(-1);
    }
  }

  navigateCollection(direction: -1 | 1): void {
    const list = this.$allCollections();
    const currentId = this.$collectionId();
    if (!list.length || !currentId) return;

    const idx = list.findIndex(c => c.id === currentId);
    if (idx === -1) return;

    // Заворот: вправо с последней → первая, влево с первой → последняя
    const nextIdx = (idx + direction + list.length) % list.length;
    const next = list[nextIdx];
    if (!next) return;

    this.router.navigate(['/recommendations', next.id]);
  }

  /** Для шаблона: есть ли соседние подборки (для кнопок-стрелок в UI) */
  readonly $hasPrev = signal(false);
  readonly $hasNext = signal(false);

  backToList(): void {
    this.router.navigate(['/recommendations']);
  }

  trackById = (_: number, m: { id: string }) => m.id;
}
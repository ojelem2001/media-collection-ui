import {
  Component, OnInit, inject, signal, DestroyRef, computed
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, of, map, forkJoin, Observable } from 'rxjs';
import { MediaApiService } from '../../services/media-api.service';
import { ICuratedCollection } from '../../models/curated-collection.interface';

@Component({
  selector: 'app-curated-collections',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './curated-collections.component.html',
  styleUrls: ['./curated-collections.component.scss'],
})
export class CuratedCollectionsComponent implements OnInit {
  private curatedService = inject(MediaApiService);
  private destroyRef = inject(DestroyRef);

  readonly $loadingList = signal(false);
  readonly $error = signal<string | null>(null);
  readonly $collections = signal<ICuratedCollection[]>([]);
  readonly $postersByCollection = signal<Record<string, string[]>>({});

  readonly $hasCollections = computed(() => this.$collections().length > 0);

  ngOnInit(): void {
    this.loadCollections();
  }

  private shuffle<T>(arr: T[]): T[] {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  private loadCollections(): void {
    this.$loadingList.set(true);
    this.$error.set(null);

    // userId может быть null — сервис сам решит, что делать
    this.curatedService.getCuratedMedia()
      .pipe(
        catchError((err) => {
          this.$error.set(err?.message || 'Ошибка загрузки подборок');
          return of([] as ICuratedCollection[]);
        }),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((data) => {
        const shuffled = this.shuffle(data).slice(0, 6);  // 4 случайных
        this.$collections.set(shuffled);
        this.$loadingList.set(false);
        this.loadPostersForAll(shuffled);
      });
  }

  private loadPostersForAll(collections: ICuratedCollection[]): void {
    if (!collections.length) return;

    const requests: Observable<{ id: string; posters: string[] }>[] = collections.map(c =>
      this.curatedService.getCollectionItems(c.id).pipe(
        map(items => ({
          id: c.id,
          posters: (items?.items ?? [])
            .map(m => m.posterUrl)
            .filter(Boolean)
            .slice(0, 3)
        })),
        catchError(() => of({ id: c.id, posters: [] }))
      )
    );

    forkJoin(requests)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(results => {
        const map: Record<string, string[]> = {};
        for (const r of results) map[r.id] = r.posters;
        this.$postersByCollection.set(map);
      });
  }

  trackById = (_: number, c: ICuratedCollection) => c.id;
}
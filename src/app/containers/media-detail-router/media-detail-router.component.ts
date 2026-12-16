import { Component, OnInit, inject, signal, DestroyRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, of, map } from 'rxjs';
import { MediaApiService } from '../../services/media-api.service';
import { IMedia } from '../../models/media.interface';
import { MediaType } from '../../models/media.enum';
import { SeriesDetailComponent } from '../../components/media-detail/series-detail/series-detail.component';
import { MovieDetailComponent } from '../../components/media-detail/movie-detail/movie-detail.component';

@Component({
  selector: 'app-media-detail-router',
  standalone: true,
  imports: [CommonModule, SeriesDetailComponent, MovieDetailComponent],
  templateUrl: './media-detail-router.component.html',
  styleUrls: ['./media-detail-router.component.scss']
})
export class MediaDetailRouterComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private mediaService = inject(MediaApiService);
  private destroyRef = inject(DestroyRef);

  readonly userId = this.route.parent?.snapshot.paramMap.get('userId') ?? null;
  readonly $similar = signal<IMedia[]>([]);

  readonly $loading = signal(false);
  readonly $error = signal<string | null>(null);
  readonly $media = signal<IMedia | null | undefined>(null);
  readonly mediaType = MediaType;

  ngOnInit(): void {
     this.route.paramMap
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe(params => {
      const mediaId = params.get('mediaId');
      if (!mediaId) {
        this.$error.set('Не найден медиа');
        return;
      }

      this.$loading.set(true);
      this.$error.set(null);
      this.$media.set(null);
      this.$similar.set([]);

      this.mediaService.getMediaById(mediaId)
        .pipe(
          catchError(() => {
            this.$error.set('Не удалось загрузить медиа');
            this.$loading.set(false);
            return of(null);
          }),
          takeUntilDestroyed(this.destroyRef)
        )
        .subscribe(media => {
          this.$media.set(media);
          this.$loading.set(false);
          if (media) this.loadSimilar(media);
        });
    });
  }

  private loadSimilar(current: IMedia): void {
    if (current.type !== MediaType.Series && current.type !== MediaType.Movie) return;

    const currentGenres = new Set(
      (current.aggregators ?? []).flatMap(a => a.genres ?? [])
    );
    if (!currentGenres.size) return;

    this.mediaService.getMedia(this.userId).pipe(
      catchError(() => of([] as IMedia[])),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(all => {
      const similar = all
        .filter(m => m.id !== current.id && m.type === current.type)
        .map(m => {
          const genres = new Set((m.aggregators ?? []).flatMap(a => a.genres ?? []));
          const overlap = [...genres].filter(g => currentGenres.has(g)).length;
          return { media: m, overlap };
        })
        .filter(x => x.overlap > 0)
        .sort((a, b) => b.overlap - a.overlap)
        .slice(0, 6)
        .map(x => x.media);

      this.$similar.set(similar);
    });
  }
}
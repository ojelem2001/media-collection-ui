import { Component, OnInit, inject, signal, DestroyRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, of, map } from 'rxjs';
import { MediaApiService } from '../../services/media-api.service';
import { IMedia } from '../../models';
import { MediaType } from '../../models/media.enum';
import { SeriesDetailComponent } from '../../components/series-detail/series-detail.component';
import { MovieDetailComponent } from '../../components/movie-detail/movie-detail.component';

@Component({
  selector: 'app-media-detail-router',
  standalone: true,
  imports: [CommonModule, SeriesDetailComponent, MovieDetailComponent],
  template: `
    @if ($loading()) {
      <div class="loader-container">Загрузка...</div>
    } @else if ($error()) {
      <div class="error-box">{{ $error() }}</div>
    } @else if ($media(); as m) {
      @switch (m.type) {
        @case (mediaType.Series) {
          <app-series-detail [media]="m"></app-series-detail>
        }
        @case (mediaType.Movie) {
          <app-movie-detail [media]="m"></app-movie-detail>
        }
        @default {
          <div class="empty-box">Страница для этого типа ещё не готова.</div>
        }
      }
    }
  `,
  styles: [`
    .loader-container { text-align: center; padding: 40px; color: var(--text-secondary); }
    .empty-box, .error-box {
      max-width: 1080px; margin: 20px auto; padding: 24px; border-radius: 8px;
      background: var(--bg-secondary); color: var(--text-secondary);
      text-align: center; font-size: 14px;
    }
    .error-box { color: #ff7a7a; border: 1px solid rgba(255,122,122,0.25); }
  `]
})
export class MediaDetailRouterComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private mediaService = inject(MediaApiService);
  private destroyRef = inject(DestroyRef);

  readonly $loading = signal(false);
  readonly $error = signal<string | null>(null);
  readonly $media = signal<IMedia | null | undefined>(null);
  readonly mediaType = MediaType;

  ngOnInit(): void {
    const mediaId = this.route.snapshot.paramMap.get('mediaId');
    const userId = this.route.parent?.snapshot.paramMap.get('userId');

    if (!mediaId || !userId) {
      this.$error.set('Не найден медиа');
      return;
    }

    this.$loading.set(true);

    this.mediaService.getMedia(userId)
      .pipe(
        map(x => x.find(x => x.id == mediaId)),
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
      });
  }
}
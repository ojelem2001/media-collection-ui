import { Injectable, signal, computed } from '@angular/core';

interface IProgressState {
  mediaWatched: Set<string>;        // mediaId
  seasonsWatched: Set<string>;      // `${mediaId}:s${n}`
}

@Injectable({ providedIn: 'root' })
export class ProgressService {
  private readonly state = signal<IProgressState>({
    mediaWatched: new Set(),
    seasonsWatched: new Set()
  });

  readonly mediaWatched = computed(() => this.state().mediaWatched);
  readonly seasonsWatched = computed(() => this.state().seasonsWatched);

  isMediaWatched(mediaId: string): boolean {
    return this.state().mediaWatched.has(mediaId);
  }

  isSeasonWatched(mediaId: string, seasonNumber: number): boolean {
    return this.state().seasonsWatched.has(`${mediaId}:s${seasonNumber}`);
  }

  toggleMedia(mediaId: string): void {
    this.state.update(s => {
      const next = new Set(s.mediaWatched);
      next.has(mediaId) ? next.delete(mediaId) : next.add(mediaId);
      return { ...s, mediaWatched: next };
    });
  }

  toggleSeason(mediaId: string, seasonNumber: number): void {
    const key = `${mediaId}:s${seasonNumber}`;
    this.state.update(s => {
      const next = new Set(s.seasonsWatched);
      next.has(key) ? next.delete(key) : next.add(key);
      return { ...s, seasonsWatched: next };
    });
  }
}
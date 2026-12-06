import {
  Component, OnInit, OnDestroy, inject, signal, computed,
  DestroyRef, PLATFORM_ID, ViewChild, ElementRef, effect
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MEDIA_MOCKS } from '../../models/mocks/media.mocks';
import { IMedia } from '../../models/media.interface';
import { AggregatorType } from '../../models/aggregator.enum';
import { MediaType } from '../../models/media.enum';

interface IYearGroup {
  year: number;
  media: IMedia[];
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);
  private destroyRef = inject(DestroyRef);
  private route = inject(ActivatedRoute);

  readonly isBrowser = isPlatformBrowser(this.platformId);
  readonly Math = Math;

  @ViewChild('wheelTrack', { static: false })
  private wheelTrack?: ElementRef<HTMLDivElement>;

  /** Все годы, сгруппированные: год → список медиа */
  readonly yearGroups: IYearGroup[];

  /** Индекс текущего года в yearGroups */
  readonly $currentIndex = signal(0);

  /** Индекс текущего медиа внутри года */
  readonly $currentMediaIndex = signal(0);

  readonly $currentGroup = computed<IYearGroup | null>(() => {
    const groups = this.yearGroups;
    if (!groups.length) return null;
    return groups[this.$currentIndex()] ?? null;
  });

  readonly $currentYear = computed(() => this.$currentGroup()?.year ?? 0);

  readonly $currentMedia = computed<IMedia | null>(() => {
    const group = this.$currentGroup();
    if (!group) return null;
    return group.media[this.$currentMediaIndex()] ?? group.media[0] ?? null;
  });

  readonly $metaLine = computed(() => {
    const m = this.$currentMedia();
    if (!m) return '';
    const parts: string[] = [String(m.year)];
    if (m.type === MediaType.Series) {
      parts.push('Сериал');
      if (m.seriesInfo?.seasons) {
        parts.push(`${m.seriesInfo.seasons} сезон${m.seriesInfo.seasons > 1 ? 'а' : ''}`);
      }
    } else {
      parts.push('Фильм');
    }
    return parts.join(' · ');
  });

  readonly $description = computed(() => {
    const m = this.$currentMedia();
    if (!m) return '';
    const kp = m.aggregators?.find(a => a.type === AggregatorType.Kinopoisk);
    return kp?.description || m.description || '';
  });

  readonly $yearCount = computed(() => this.$currentGroup()?.media.length ?? 0);

  private paused = false;
  private switching = false;
  private timer: ReturnType<typeof setInterval> | null = null;
  private readonly intervalMs = 9000;

  constructor() {
    // Группируем: год → все медиа этого года (с постерами)
    const byYear = new Map<number, IMedia[]>();
    for (const m of MEDIA_MOCKS) {
      if (!m.posterUrl) continue;
      if (!byYear.has(m.year)) byYear.set(m.year, []);
      byYear.get(m.year)!.push(m);
    }

    this.yearGroups = Array.from(byYear.entries())
      .map(([year, media]) => ({ year, media }))
      .sort((a, b) => a.year - b.year);

    // Центрировать колесо при смене года
    effect(() => {
      const idx = this.$currentIndex();
      if (idx == null) return;
      queueMicrotask(() => this.centerWheel(idx));
    });
  }

  get userId(): string | null {
    return this.route.parent?.snapshot.paramMap.get('userId') ?? null;
  }

  ngOnInit(): void {
    if (!this.yearGroups.length) return;

    // Случайный старт
    const startIdx = Math.floor(Math.random() * this.yearGroups.length);
    this.$currentIndex.set(startIdx);
    this.pickRandomMediaForCurrentYear();

    if (this.isBrowser && !this.prefersReducedMotion()) {
      this.startTimer();
    }
  }

  ngOnDestroy(): void {
    this.stopTimer();
  }

  onMouseEnter(): void { this.paused = true; }
  onMouseLeave(): void { this.paused = false; }

  selectYear(index: number): void {
    if (index === this.$currentIndex()) return;
    this.$currentIndex.set(index);
    this.pickRandomMediaForCurrentYear();
  }

  trackGroup = (_: number, g: IYearGroup) => g.year;

  private startTimer(): void {
    this.stopTimer();
    this.timer = setInterval(() => {
      if (this.paused || this.switching) return;
      this.nextYear();
    }, this.intervalMs);
  }

  private stopTimer(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  private nextYear(): void {
    const total = this.yearGroups.length;
    if (total < 2) return;

    this.switching = true;
    const next = (this.$currentIndex() + 1) % total;
    this.$currentIndex.set(next);
    this.pickRandomMediaForCurrentYear();
    setTimeout(() => { this.switching = false; }, 600);
  }

  /** Случайное медиа из текущего года, не повторяя текущее (если возможно) */
  private pickRandomMediaForCurrentYear(): void {
    const group = this.$currentGroup();
    if (!group || group.media.length === 0) {
      this.$currentMediaIndex.set(0);
      return;
    }

    const current = this.$currentMediaIndex();
    let next = Math.floor(Math.random() * group.media.length);
    let guard = 0;
    while (next === current && group.media.length > 1 && guard < 10) {
      next = Math.floor(Math.random() * group.media.length);
      guard++;
    }
    this.$currentMediaIndex.set(next);
  }

  private centerWheel(index: number): void {
    if (!this.isBrowser) return;
    const track = this.wheelTrack?.nativeElement;
    if (!track) return;

    const items = track.querySelectorAll<HTMLElement>('.wheel-year');
    const active = items[index];
    if (!active) return;

    const trackRect = track.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    const offset = (activeRect.left + activeRect.width / 2) - (trackRect.left + trackRect.width / 2);
    track.style.transform = `translate(calc(-50% - ${offset}px), -50%)`;
  }

  private prefersReducedMotion(): boolean {
    if (!this.isBrowser) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
}
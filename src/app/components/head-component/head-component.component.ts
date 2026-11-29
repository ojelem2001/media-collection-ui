import { Component, Inject, PLATFORM_ID, OnInit, OnDestroy, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router, NavigationEnd, RouterLink, RouterLinkActive } from '@angular/router';
import { filter, Subscription, startWith } from 'rxjs';
import { AuthFormComponent } from '../auth/auth-form/auth-form.component';
import { ThemeSwitcherComponent } from '../theme-switcher/theme-switcher.component';

@Component({
  selector: 'app-head',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, AuthFormComponent, ThemeSwitcherComponent],
  templateUrl: './head-component.component.html',
  styleUrls: ['./head-component.component.scss']
})
export class HeadComponent implements OnInit, OnDestroy {
  readonly userId = signal<string | null>(null);
  readonly isBrowser: boolean;
  private sub?: Subscription;

  constructor(
    @Inject(PLATFORM_ID) platformId: Object,
    private router: Router
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    this.syncUserId(this.router.url);

    this.sub = this.router.events
      .pipe(
        filter(e => e instanceof NavigationEnd),
        startWith(null)
      )
      .subscribe(() => this.syncUserId(this.router.url));
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  private syncUserId(url: string): void {
    const first = url.split('?')[0].split('#')[0].split('/').filter(Boolean)[0];
    this.userId.set(!first || first === 'register' ? null : first);
  }
}
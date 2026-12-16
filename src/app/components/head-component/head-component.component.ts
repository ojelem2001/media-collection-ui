import { Component, Inject, PLATFORM_ID, inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth-api.service';
import { AuthFormComponent } from '../auth/auth-form/auth-form.component';
import { ThemeSwitcherComponent } from '../theme-switcher/theme-switcher.component';

@Component({
  selector: 'app-head',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    AuthFormComponent,
    ThemeSwitcherComponent
  ],
  templateUrl: './head-component.component.html',
  styleUrls: ['./head-component.component.scss']
})
export class HeadComponent {
  private auth = inject(AuthService);
  readonly isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  /** computed<string | null> из AuthService */
  readonly userId = this.auth.userId;

  /** computed<boolean> из AuthService */
  readonly isAuthenticated = this.auth.isAuthenticated;
}
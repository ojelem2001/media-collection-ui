import { isPlatformServer, isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID, OnInit, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from '../../services';
import { MediaType } from '../../models/media.enum';
import { IFilterOptions } from '../../models/filter-options.interface';
import { IUser } from '../../models/user.interface';
import { ActivatedRoute, RouterLink } from '@angular/router';          // ← RouterLink
import { ThemeSwitcherComponent } from '../../components/theme-switcher/theme-switcher.component';
import { MediaFiltersComponent } from '../../components/media-filters/media-filters.component';
import { AuthFormComponent } from '../auth/auth-form/auth-form.component';

@Component({
  selector: 'app-head',
  standalone: true,
  imports: [
    RouterLink,
    ThemeSwitcherComponent,
    MediaFiltersComponent,
    AuthFormComponent
  ],
  templateUrl: './head-component.component.html',
  styleUrls: ['./head-component.component.scss']
})
export class HeadComponent {
   isBrowser = false; 

  constructor(
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }
}
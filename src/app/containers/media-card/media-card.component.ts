import { isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID, OnInit, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from '../../services';
import { ActivatedRoute, RouterLink } from '@angular/router';          // ← RouterLink
import { ThemeSwitcherComponent } from '../../components/theme-switcher/theme-switcher.component';
import { MediaFiltersComponent } from '../../components/media-filters/media-filters.component';
 
@Component({
  selector: 'app-media-card',
  standalone: true,
  imports: [
    RouterLink,
    ThemeSwitcherComponent,
    MediaFiltersComponent
  ],
  templateUrl: './media-card.component.html',
  styleUrls: ['./media-card.component.scss']
})
export class UserCardComponent implements OnInit {
  protected readonly title = signal('my-media-collection');
  private platformId: Object;

  userId: string | undefined;
  isBrowser: boolean;

  constructor(
    @Inject(PLATFORM_ID) platformId: Object,
    private route: ActivatedRoute
  ) {
    this.platformId = platformId;
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
  }
}
import { Routes } from '@angular/router';
import { UserMediaComponent } from './containers/user-media/user-media.component';
import { ShowcaseComponent } from './containers/showcase/showcase.component';
import { RegisterComponent } from './components/auth/register/register.component';
import { CuratedCollectionsComponent } from './containers/curated-collections/curated-collections.component';
import { UserCardComponent } from './containers/media-card/media-card.component';

export const routes: Routes = [
  {
    path: 'register',
    component: RegisterComponent,
    pathMatch: 'full'
  },
  {
    path: ':userId',
    children: [
      { path: '', redirectTo: 'curated', pathMatch: 'full' },
      { path: 'curated', component: CuratedCollectionsComponent },
      { path: 'collection', component: UserMediaComponent },
      { path: 'media/:mediaId', component: UserCardComponent }
    ]
  },
  {
    path: '',
    component: ShowcaseComponent,
    pathMatch: 'full'
  }
];
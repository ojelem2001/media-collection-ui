import { Routes } from '@angular/router';
import { UserCatalogComponent } from './containers/user-catalog/user-catalog.component';
import { RegisterComponent } from './components/auth/register/register.component';
import { CuratedCollectionsComponent } from './containers/curated-collections/curated-collections.component';
import { MediaDetailRouterComponent } from './containers/media-detail-router/media-detail-router.component';
import { HomeComponent } from './containers/home/home.component';
import { CuratedCollectionDetailComponent } from './containers/curated-collection-detail/curated-collection-detail.component';

export const routes: Routes = [
  // 1. Конкретные маршруты — сначала
  {
    path: 'register',
    component: RegisterComponent,
    pathMatch: 'full'
  },
  {
    path: 'home',
    component: HomeComponent,
    pathMatch: 'full'
  },
  {
    path: 'recommendations',
    component: CuratedCollectionsComponent,
    data: { guest: true }
  },
  {
    path: 'recommendations/:collectionId',
    component: CuratedCollectionDetailComponent,
    pathMatch: 'full'
  },
  {
    path: 'media/:mediaId',
    component: MediaDetailRouterComponent,
    pathMatch: 'full'
  },
  {
    path: '',
    component: HomeComponent,
    pathMatch: 'full'
  },

  {
    path: ':userId',
    children: [
      { path: '', redirectTo: 'collection', pathMatch: 'full' },
      { path: 'collection', component: UserCatalogComponent },
    ]
  },

  // 4. Fallback
  { path: '**', redirectTo: '' }
];
import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: 'register', renderMode: RenderMode.Prerender },
  { path: 'home', renderMode: RenderMode.Server },
  { path: 'recommendations', renderMode: RenderMode.Server },
  { path: 'recommendations/:mediaId', renderMode: RenderMode.Server },
  { path: ':userId/collection', renderMode: RenderMode.Server },
  { path: 'media/:mediaId', renderMode: RenderMode.Server },
  { path: '', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Server }
];
import { Injectable } from '@angular/core';
import { IMedia } from '../models/media.interface';
import { ICuratedCollection } from '../models/curated-collection.interface';
import { ICuratedCollectionItems } from '../models/curated-collection-items.interface';
import { MEDIA_MOCKS } from '../models/mocks/media.mocks';
import { CURATED_MOCKS, getCuratedItems } from '../models/mocks/curated.mocks';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MediaApiService {
  constructor(private http: HttpClient) { }

  getMediaById(userId: string, mediaId: string): Observable<IMedia | undefined> {
    return of(MEDIA_MOCKS.find(x => x.id == mediaId));
  }

  getMedia(userId: string): Observable<IMedia[]> {
    const url = `${environment.apiUrl}/api/users/${userId}/media`;

    // В моковом режиме используем MOCKS, в продакшене делаем запрос
    if (environment.useMocks) {
      return of(MEDIA_MOCKS);
    }

    return this.http.get<IMedia[]>(url);
  }

  getCuratedMedia(userId: string): Observable<ICuratedCollection[]> {
    if (environment.useMocks) {
      return of(CURATED_MOCKS);
    }
    return this.http.get<ICuratedCollection[]>(`${environment.apiUrl}/api/users/${userId}/curated`);
  }

  getCollectionItems(userId: string, collectionId: string): Observable<ICuratedCollectionItems> {
    if (environment.useMocks) {
      return of(getCuratedItems(collectionId));
    }
    return this.http.get<ICuratedCollectionItems>(`${environment.apiUrl}/api/users/${userId}/curated/${collectionId}/items`);
  }
}

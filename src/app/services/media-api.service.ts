import { Injectable, } from '@angular/core';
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
export class MediaService {
  constructor(private http: HttpClient) {}

 getMedia(userId: string): Observable<IMedia[]> {
   const url = `${environment.apiUrl}/api/users/${userId}/media`;
    return of(MEDIA_MOCKS)
  };
  
  getCuratedMedia(userId: string): Observable<ICuratedCollection[]> {
   const url = `${environment.apiUrl}/api/users/${userId}curated`;
    return of(CURATED_MOCKS)};
  
  getCollectionItems(userId: string, collectionId: string): Observable<ICuratedCollectionItems> {
   const url = `${environment.apiUrl}/api/users/${userId}curated/${collectionId}/items`;
    return of(getCuratedItems(collectionId))};
}

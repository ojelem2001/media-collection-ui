import { IMedia } from './../media.interface';
import seriesJson from '../../../assets/series-collection.json';
import moviesJson from '../../../assets/movies-collection.json';

export const MEDIA_MOCKS: IMedia[] = 
[
  ...moviesJson,
  ...seriesJson
];
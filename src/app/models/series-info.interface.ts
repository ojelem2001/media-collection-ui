import { ISeasonInfo } from './season-info.interface';

export interface ISeriesInfo {
  seasons: number;
  episodes: number;
  endYear: number;
  seasonDetails?: ISeasonInfo[]
}
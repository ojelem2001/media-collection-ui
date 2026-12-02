import { MediaType } from './media.enum';
import { IMediaPlatform } from './media-platform.interface';
import { ISeriesInfo } from './series-info.interface';
import { ICastMember } from './cast-member.interface';

export interface IMedia {
  /** Признак проверки корректности заполнения */
  verified?: boolean;
  id?: string;
  title: string;
  originalTitle?: string;
  year: number;
  description: string;
  posterUrl: string;
  aggregators: IMediaPlatform[],
  type: MediaType;
  seriesInfo?: ISeriesInfo | null,
  seasons?: number;
  episodes?: number;
  cast?: ICastMember[] | null;
}
import { DecadeFilter } from './decade.enum';
import { MediaType } from './media.enum';

export interface IFilterOptions {
  genre: string;
  decades: DecadeFilter;
  searchQuery: string;
  year?: number | null;
  type?: MediaType | ''; 
}

// Дефолтные значения фильтров
export const DEFAULT_FILTER_OPTIONS: IFilterOptions = {
  genre: '',
  decades: DecadeFilter.ALL,
  searchQuery: '',
  year: null,
  type: ''
};

import { DecadeFilter } from '../../models/decade.enum';
import { IFilterOptions } from '../../models/filter-options.interface';

export const DEFAULT_FILTER_OPTIONS: IFilterOptions = {
  genre: '',
  decades: DecadeFilter.ALL,
  searchQuery: '',
  year: null,
  type: '',
};
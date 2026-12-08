import { Injectable } from '@angular/core';
import { IMedia } from '../models/media.interface';
import { DecadeFilter } from '../models/decade.enum';
import { AggregatorType } from '../models/aggregator.enum';
import { IAvailableFilterOptions } from '../models/available-filter-options.interface';
import { BehaviorSubject } from 'rxjs';
import { normalizeGenre } from '../utils/normalize-genre.function';

@Injectable({
  providedIn: 'root'
})
export class FilterService {
  private _availableOptions = new BehaviorSubject<IAvailableFilterOptions>({ genres: [], years: [] });
  availableOptions$ = this._availableOptions.asObservable();

  updateAvailableOptions(options: IAvailableFilterOptions) {
    this._availableOptions.next(options);
  }

  filterByGenre(items: IMedia[], genre: string | undefined): IMedia[] {
    if (!genre) return items;
    return items.filter(item => {
      let genres = item.aggregators?.find(x => x.type == AggregatorType.Kinopoisk)?.genres ?? [];
      return genres?.some(g => g.toLowerCase().includes(genre.toLowerCase()));
    });
  }

  filterByYear(items: IMedia[], year: number | undefined): IMedia[] {
    if (year === undefined || year === 0) return items;
    return items.filter(item => item.year === year);
  }

 getAvailableGenres(items: IMedia[]): string[] {
  const allGenres = items.flatMap(item =>
    item.aggregators?.find(x => x.type === AggregatorType.Kinopoisk)?.genres ?? []
  );

  const normalized = allGenres
    .map(g => normalizeGenre(g))
    .filter(g => g.length > 0);

  return [...new Set(normalized)]
    .sort((a, b) => a.localeCompare(b, 'ru'));
}

  getAvailableYears(items: IMedia[]): number[] {
    const years = items.map(item => item.year).filter(y => y !== undefined);
    return [...new Set(years)].sort((a, b) => b - a);
  }

  filterBySearch(items: IMedia[], query: string | undefined): IMedia[] {
    if (!query) return items;
    
    const lowerQuery = query.toLowerCase();
    return items.filter(item => 
      (item.title ?? '').toLowerCase().includes(lowerQuery) || 
      (item.description ?? '').toLowerCase().includes(lowerQuery)
    );
  }

  filterByDecade(movies: IMedia[], decade: DecadeFilter | undefined): IMedia[] { 
    if (!decade || decade === DecadeFilter.ALL) {
      return movies;
    }
    
    switch(decade) {
      case DecadeFilter.Y1950:
        return movies.filter(m => m.year >= 1950 && m.year < 1960);
      case DecadeFilter.Y1960:
        return movies.filter(m => m.year >= 1960 && m.year < 1970);
      case DecadeFilter.Y1970:
        return movies.filter(m => m.year >= 1970 && m.year < 1980);
      case DecadeFilter.Y1980:
        return movies.filter(m => m.year >= 1980 && m.year < 1990);
      case DecadeFilter.Y1990:
        return movies.filter(m => m.year >= 1990 && m.year < 2000);
      case DecadeFilter.Y2000:
        return movies.filter(m => m.year >= 2000 && m.year < 2010);
      case DecadeFilter.Y2010:
        return movies.filter(m => m.year >= 2010 && m.year < 2020);
      case DecadeFilter.Y2020:
        return movies.filter(m => m.year >= 2020);
      default:
        return movies;
    }
  }
}

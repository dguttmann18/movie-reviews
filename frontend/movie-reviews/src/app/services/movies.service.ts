import { Injectable } from '@angular/core';
import { movieStats } from '../data/dashboard-card.data';
import { movieHeadings, movieRows } from '../data/table-headings.data';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  getMovieStates() {
    return movieStats;
  }

  getTableHeadings() {
    return movieHeadings;
  }

  getRowData() {
    return movieRows;
  }

  getReview(id: number) {

  }
}

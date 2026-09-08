import { Injectable } from '@angular/core';
import { movieStats } from '../data/dashboard-card.data';
import { movieHeadings, movieRows } from '../data/table-headings.data';
import { movieReviews } from '../data/movie-review.data';
import { MovieReview } from '../models/review.model';

@Injectable({
  providedIn: 'root',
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

  getReview(id: number) {}

  getMovieReviews(): MovieReview[] {
    return movieReviews;
  }
}

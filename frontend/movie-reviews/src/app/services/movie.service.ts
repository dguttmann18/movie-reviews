import { inject, Injectable } from '@angular/core';
import { movieStats } from '../data/dashboard-card.data';
import { companies, locations, movieReviews } from '../data/movie-review.data';
import { MovieReview } from '../models/review.model';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  private http = inject(HttpClient);

  getCompany() {
    return companies;
  }

  getLocations() {
    return locations;
  }

  getMovieStates() {
    return movieStats;
  }

  getReview(id: number) {
    return movieReviews[id - 1];
  }

  getMovieReviews(): MovieReview[] {
    return movieReviews;
  }

  createReview(review: MovieReview): Observable<MovieReview> {
    return this.http.post<MovieReview>('api/movies', review);
  }

  updateReview(review: MovieReview): Observable<MovieReview> {
    return this.http.patch<MovieReview>(`api/movies/${review.movieId}`, review);
  }
}

import { inject, Injectable } from '@angular/core';
import { movieStats } from '../data/dashboard-card.data';
import { companies, locations, movieReviews } from '../data/movie-review.data';
import { MovieReview } from '../models/review.model';
import { Observable } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Page } from '../models/page.model';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  private http = inject(HttpClient);

  private apiUrl = environment.apiUrl;

  getCompany(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/company`);
  }

  getLocations() {
    return this.http.get<string[]>(`${this.apiUrl}/locations`);
  }

  getMovieStates() {
    return movieStats;
  }

  getReview(id: number): Observable<MovieReview> {
    return this.http.get<MovieReview>(`${this.apiUrl}/${id}`);
  }

  getMovieReviews(
    page: number,
    size: number,
    sort: string
  ): Observable<Page<MovieReview>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', sort);

    return this.http.get<Page<MovieReview>>(
      `${this.apiUrl}/all/active`,
      { params }
    );
  }

  getMovieReviewsContaining(
    value: string,
    page: number,
    size: number,
    sort: string
  ): Observable<Page<MovieReview>> {
    const params = new HttpParams()
      .set('value', value)
      .set('page', page)
      .set('size', size)
      .set('sort', sort);

    return this.http.get<Page<MovieReview>>(
      `${this.apiUrl}/search`,
      { params }
    );
  }

  createReview(review: MovieReview): Observable<MovieReview> {
    return this.http.post<MovieReview>(`${this.apiUrl}/new`, review);
  }

  updateReview(review: MovieReview): Observable<MovieReview> {
    return this.http.patch<MovieReview>(`${this.apiUrl}/update/${review.id}`, review);
  }
}

import { inject, Injectable } from '@angular/core';
import { movieStats } from '../data/dashboard-card.data';
import { MovieReview, ReviewQuery } from '../models/review.model';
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

  getMovieReviews({ search, page, size, sort }: ReviewQuery): Observable<Page<MovieReview>> {
    let params = new HttpParams().set('page', page).set('size', size).set('sort', sort);

    const term = search?.trim();
    if (term) {
      params = params.set('value', term);
    }

    return this.http.get<Page<MovieReview>>(`${this.apiUrl}/${term ? 'search' : 'all/active'}`, {
      params,
    });
  }

  createReview(review: MovieReview): Observable<MovieReview> {
    return this.http.post<MovieReview>(`${this.apiUrl}/new`, review);
  }

  updateReview(review: MovieReview): Observable<MovieReview> {
    return this.http.patch<MovieReview>(`${this.apiUrl}/update/${review.id}`, review);
  }

  deleteReview(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

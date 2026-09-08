import { Injectable } from '@angular/core';
import { companies, locations, movieReviews } from '../data/movie-review.data';

@Injectable({
  providedIn: 'root',
})
export class MovieReviewsService {
  getCompany() {
    return companies;
  }

  getLocations() {
    return locations;
  }


}

import { ResolveFn } from '@angular/router';
import { MovieReview } from '../models/review.model';
import { inject } from '@angular/core';
import { MovieService } from '../services/movie.service';

export const movieReviewResolver: ResolveFn<MovieReview> = (route) => {
  const movieService = inject(MovieService);
  const id = Number(route.paramMap.get('id'));

  return movieService.getReview(id);
};

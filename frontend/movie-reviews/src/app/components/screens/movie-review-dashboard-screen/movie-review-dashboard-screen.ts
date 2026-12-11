import { Component, inject, output, signal } from '@angular/core';
import { MovieService } from '../../../services/movie.service';
import { MovieReview, MovieReviewField } from '../../../models/review.model';
import { ReactiveFormsModule } from '@angular/forms';
import { SeachBar } from '../../shared/seach-bar/seach-bar';
import { Router } from '@angular/router';
import { MovieReviewCard } from '../../cards/movie-review-card/movie-review-card';
import { Toggle } from '../../shared/toggle/toggle';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { combineLatest, switchMap } from 'rxjs';
import {NgClass} from '@angular/common';

@Component({
  selector: 'app-movie-review-dashboard-screen',
  imports: [ReactiveFormsModule, SeachBar, MovieReviewCard, Toggle, NgClass],
  templateUrl: './movie-review-dashboard-screen.html',
  styleUrl: './movie-review-dashboard-screen.scss',
})
export class MovieReviewDashboardScreen {
  private movieService = inject(MovieService);
  private router = inject(Router);

  orderBy = signal<MovieReviewField>(MovieReviewField.TITLE);
  isAscending = signal<boolean>(true);

  private sorting$ = combineLatest([toObservable(this.orderBy), toObservable(this.isAscending)]);

  movieReviews = toSignal(
    this.sorting$.pipe(
      switchMap(([orderBy, isAscending]) =>
        this.movieService.getMovieReviews(orderBy.valueOf(), isAscending),
      ),
    ),
    {
      initialValue: [] as MovieReview[],
    },
  );

  expanded: boolean = true;
  toggleLabel: string = 'Collapse';

  showInformation: boolean = true;
  showReviews: boolean = false;

  toggleShowInformation(value: boolean) {
    this.showInformation = value;
  }

  toggleShowReviews(value: boolean) {
    this.showReviews = value;
  }

  toggleExpanded(): void {
    this.expanded = !this.expanded;
    this.toggleLabel = this.toggleLabel === 'Collapse' ? 'Expand' : 'Collapse';
  }

  changeOrderBy(field: string) {
    this.orderBy.set(field as MovieReviewField);
  }

  changeSortDirection(): void {
    this.isAscending.update((value) => !value);
  }

  newReviewClicked = output();

  newReviewSubmit() {
    // this.newReviewClicked.emit();
    this.router.navigate(['movies/new']);
  }

  runSearch(value: string) {
    toSignal(
      this.sorting$.pipe(
        switchMap(([value, this.orderBy(), this.isAscending()]) =>
          this.movieService.getMovieReviewsContaining(value, this.orderBy(), this.isAscending()),
        ),
      ),
      {
        initialValue: [] as MovieReview[],
      })
  }
}

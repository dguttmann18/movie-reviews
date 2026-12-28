import { Component, computed, inject, output, signal } from '@angular/core';
import { MovieService } from '../../../services/movie.service';
import { MovieReview, MovieReviewField } from '../../../models/review.model';
import { ReactiveFormsModule } from '@angular/forms';
import { SearchBar } from '../../shared/search-bar/search-bar.component';
import { Router } from '@angular/router';
import { MovieReviewCard } from '../../cards/movie-review-card/movie-review-card';
import { Toggle } from '../../shared/toggle/toggle';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, EMPTY, exhaustMap, finalize, scan, startWith, Subject, switchMap, tap } from 'rxjs';
import { NgClass } from '@angular/common';

interface ReviewList {
  reviews: MovieReview[];
  totalElements: number;
  last: boolean;
}

const EMPTY_LIST: ReviewList = { reviews: [], totalElements: 0, last: true };

@Component({
  selector: 'app-movie-review-dashboard-screen-screen',
  imports: [ReactiveFormsModule, SearchBar, MovieReviewCard, Toggle, NgClass],
  templateUrl: './movie-review-dashboard-screen.html',
  styleUrl: './movie-review-dashboard-screen.scss',
})
export class MovieReviewDashboardScreen {
  private movieService = inject(MovieService);
  private router = inject(Router);

  newReviewClicked = output();

  readonly pageSize = 10;

  searchValue = signal('');
  orderBy = signal<MovieReviewField>(MovieReviewField.DATE_OF_VIEWING);
  isAscending = signal(true);

  /** The trimmed search term, used for the request, the result count and highlighting. */
  searchTerm = computed(() => this.searchValue().trim());

  loading = signal(false);
  loadError = signal(false);

  private loadMore$ = new Subject<void>();

  private filters = computed(() => ({
    search: this.searchTerm(),
    sort: `${this.orderBy()},${this.isAscending() ? 'asc' : 'desc'}`,
  }));

  /**
   * Whenever the search or sort changes, start again from page 0. Each "Load more" click
   * fetches the next page and appends it. exhaustMap ignores clicks while a page is loading.
   */
  private reviewList = toSignal(
    toObservable(this.filters).pipe(
      switchMap((filters) => {
        let nextPage = 0;

        return this.loadMore$.pipe(
          startWith(undefined),
          exhaustMap(() => {
            this.loading.set(true);
            this.loadError.set(false);
            return this.movieService
              .getMovieReviews({ ...filters, page: nextPage, size: this.pageSize })
              .pipe(
                tap(() => nextPage++),
                catchError(() => {
                  this.loadError.set(true);
                  return EMPTY;
                }),
                finalize(() => this.loading.set(false)),
              );
          }),
          scan(
            (list, page): ReviewList => ({
              reviews: [...list.reviews, ...page.content],
              totalElements: page.totalElements,
              last: page.last,
            }),
            EMPTY_LIST,
          ),
        );
      }),
    ),
  );

  movieReviews = computed(() => this.reviewList()?.reviews ?? []);
  totalElements = computed(() => this.reviewList()?.totalElements ?? 0);
  hasMore = computed(() => !(this.reviewList()?.last ?? true));
  /** True until the first page for the current filters has arrived. */
  initialLoad = computed(() => this.reviewList() === undefined && !this.loadError());

  showInformation: boolean = true;
  showReviews: boolean = false;

  toggleShowInformation(value: boolean) {
    this.showInformation = value;
  }

  toggleShowReviews(value: boolean) {
    this.showReviews = value;
  }

  changeOrderBy(field: string) {
    this.orderBy.set(field as MovieReviewField);
  }

  changeSortDirection(): void {
    this.isAscending.update((value) => !value);
  }

  runSearch(value: string) {
    // The search bar can send the same term twice (Enter, then the debounce); don't reload for that.
    if (value.trim() === this.searchTerm()) {
      return;
    }
    this.searchValue.set(value);
  }

  /** Also used for "Try again": a failed request doesn't advance the page, so this retries it. */
  loadMore() {
    this.loadMore$.next();
  }

  newReviewSubmit() {
    this.router.navigate(['movies/new']);
  }
}

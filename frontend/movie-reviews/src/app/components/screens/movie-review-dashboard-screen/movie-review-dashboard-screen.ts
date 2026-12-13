import { Component, computed, inject, output, signal } from '@angular/core';
import { MovieService } from '../../../services/movie.service';
import { MovieReviewField } from '../../../models/review.model';
import { ReactiveFormsModule } from '@angular/forms';
import { SearchBar } from '../../shared/search-bar/search-bar.component';
import { Router } from '@angular/router';
import { MovieReviewCard } from '../../cards/movie-review-card/movie-review-card';
import { Toggle } from '../../shared/toggle/toggle';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-movie-review-dashboard-screen',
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
  pageIndex = signal(0);

  private query = computed(() => ({
    search: this.searchValue().trim(),
    sort: `${this.orderBy()},${this.isAscending() ? 'asc' : 'desc'}`,
    page: this.pageIndex(),
  }));

  reviewPage = toSignal(
    toObservable(this.query).pipe(
      switchMap((q) => this.movieService.getMovieReviews({ ...q, size: this.pageSize })),
    ),
  );

  movieReviews = computed(() => this.reviewPage()?.content ?? []);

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
    this.pageIndex.set(0);
  }

  changeSortDirection(): void {
    this.isAscending.update((value) => !value);
    this.pageIndex.set(0);
  }

  runSearch(value: string) {
    this.searchValue.set(value);
    this.pageIndex.set(0);
  }

  previousPage() {
    if (!this.reviewPage()?.first) this.pageIndex.update((p) => p - 1);
  }

  nextPage() {
    if (!this.reviewPage()?.last) this.pageIndex.update((p) => p + 1);
  }

  newReviewSubmit() {
    this.router.navigate(['movies/new']);
  }
}

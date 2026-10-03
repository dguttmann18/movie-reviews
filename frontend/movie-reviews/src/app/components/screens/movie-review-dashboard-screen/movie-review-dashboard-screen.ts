import { Component, inject, output } from '@angular/core';
import { MovieService } from '../../../services/movie.service';
import { MovieReview } from '../../../models/review.model';
import { ReactiveFormsModule } from '@angular/forms';
import { SeachBar } from '../../shared/seach-bar/seach-bar';
import { Router } from '@angular/router';
import { MovieReviewCard } from '../../cards/movie-review-card/movie-review-card';
import { Toggle } from '../../shared/toggle/toggle';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-movie-review-dashboard-screen',
  imports: [ReactiveFormsModule, SeachBar, MovieReviewCard, Toggle],
  templateUrl: './movie-review-dashboard-screen.html',
  styleUrl: './movie-review-dashboard-screen.scss',
})
export class MovieReviewDashboardScreen {
  private movieService = inject(MovieService);
  private router = inject(Router);

  movieReviews = toSignal(this.movieService.getMovieReviews(), { initialValue: [] as MovieReview[] });
  expanded: boolean = true;
  toggleLabel: string = 'Collapse';

  showInformation: boolean = true;

  toggleShowInformation(value: boolean) {
    this.showInformation = value;
  }

  toggleExpanded(): void {
    this.expanded = !this.expanded;
    this.toggleLabel = this.toggleLabel === 'Collapse' ? 'Expand' : 'Collapse';
  }

  newReviewClicked = output();

  newReviewSubmit() {
    // this.newReviewClicked.emit();
    this.router.navigate(['movies/new']);
  }
}

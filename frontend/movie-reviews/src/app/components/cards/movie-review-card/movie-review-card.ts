import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { MovieReview } from '../../../models/review.model';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { StarRating } from '../../shared/star-rating/star-rating';
import { containsTerm, HighlightText } from '../../shared/highlight-text/highlight-text';

@Component({
  selector: 'app-movie-review-card',
  imports: [DatePipe, StarRating, HighlightText],
  templateUrl: './movie-review-card.html',
  styleUrl: './movie-review-card.scss',
})
export class MovieReviewCard {
  router = inject(Router);

  data = input.required<MovieReview>();
  informationVisible = input<boolean>(true);
  isExpanded = input<boolean>(false);
  /** Current search term; matching text in the card is highlighted. */
  highlight = input<string>('');

  /** True when the search term only shows up in the review text. */
  reviewMatches = computed(() => containsTerm(this.data().review, this.highlight()));

  // Open the review automatically when the search matched its text, so the highlight is visible.
  expanded = linkedSignal(() => this.isExpanded() || this.reviewMatches());

  toggleExpanded() {
    this.expanded.update(value => !value);
  }

  editMovie() {
    this.router.navigate(['/movies/', this.data().id]);
  }
}

import { Component, computed, input } from '@angular/core';

/**
 * Shows a rating as five stars, rounded to the nearest half star.
 * The rating is given on a scale of 0..max (default 10).
 */
@Component({
  selector: 'app-star-rating',
  imports: [],
  templateUrl: './star-rating.html',
  styleUrl: './star-rating.scss',
})
export class StarRating {
  rating = input.required<number | undefined>();
  max = input<number>(10);

  /** Rating converted to 0..5 stars, rounded to the nearest half. */
  stars = computed(() => {
    const rating = this.rating() ?? 0;
    const max = this.max() || 10;
    const fiveStarScale = (Math.min(Math.max(rating, 0), max) / max) * 5;
    return Math.round(fiveStarScale * 2) / 2;
  });

  fillPercent = computed(() => (this.stars() / 5) * 100);

  label = computed(() => `Rated ${this.rating() ?? 0} out of ${this.max()}`);
}

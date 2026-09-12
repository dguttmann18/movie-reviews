import { Component, inject, input } from '@angular/core';
import { MovieReview } from '../../../models/review.model';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-movie-review-card',
  imports: [DatePipe],
  templateUrl: './movie-review-card.html',
  styleUrl: './movie-review-card.scss',
})
export class MovieReviewCard {
  router = inject(Router);

  data = input.required<MovieReview>();
  informationVisible = input<boolean>(true);
  expanded: boolean = false;


  toggleExpanded() {
    this.expanded = !this.expanded;
  }

  editMovie() {
    this.router.navigate(['/movies/', this.data().movieId]);
  }
}

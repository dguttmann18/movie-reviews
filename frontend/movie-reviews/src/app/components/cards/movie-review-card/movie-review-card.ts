import { Component, inject, input, linkedSignal, OnInit } from '@angular/core';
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
  isExpanded = input<boolean>(false);

  expanded = linkedSignal(() => this.isExpanded());

  toggleExpanded() {
    this.expanded.update(value => !value);
  }

  editMovie() {
    this.router.navigate(['/movies/', this.data().id]);
  }
}

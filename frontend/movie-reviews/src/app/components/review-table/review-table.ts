import { Component, inject, input, output } from '@angular/core';
import { MovieService } from '../../services/movies.service';
import { MovieRow } from '../../models/review.model';
import { DatePipe, NgClass } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ReviewRowItem } from '../review-row-item/review-row-item';
import { Router } from '@angular/router';

@Component({
  selector: 'app-review-table',
  imports: [DatePipe, NgClass, ReactiveFormsModule, ReviewRowItem],
  templateUrl: './review-table.html',
  styleUrl: './review-table.scss',
})
export class ReviewTable {
  private router = inject(Router);

  headings = input.required<string[]>();
  rows = input.required<MovieRow[]>();

  seeReview(id: number) {
    this.router.navigate(['/movies', id]);
  }
}

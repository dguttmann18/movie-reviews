import { Component, inject, input, output } from '@angular/core';
import { MovieService } from '../../services/movies.service';
import { MovieRow } from '../../models/movie-row.model';
import { DatePipe, NgClass } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-review-table',
  imports: [DatePipe, NgClass, ReactiveFormsModule],
  templateUrl: './review-table.html',
  styleUrl: './review-table.scss',
})
export class ReviewTable {
  headings = input.required<string[]>();
  rows = input.required<MovieRow[]>();

  newReviewClicked = output();

  searchForm: FormGroup = new FormGroup({
    searchValue: new FormControl("")
  });

  newReviewSubmit() {
    this.newReviewClicked.emit();
  }
}

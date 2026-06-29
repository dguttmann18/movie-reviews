import { Component, input, output } from '@angular/core';
import {Dashboard} from "../dashboard/dashboard";
import {ReviewTable} from "../review-table/review-table";
import { EditMovieReviewForm } from '../edit-movie-review-form/edit-movie-review-form';

@Component({
  selector: 'app-edit-movie-review-page',
  imports: [Dashboard, ReviewTable, EditMovieReviewForm],
  templateUrl: './edit-movie-review-page.html',
  styleUrl: './edit-movie-review-page.scss',
})
export class EditMovieReviewPage {
  mode = input<string>('Add New Movie Review');
  backSelected = output();

  onBackSelected() {
    this.backSelected.emit();
  }
}

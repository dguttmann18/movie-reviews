import { Component, inject, input, output } from '@angular/core';
import {Dashboard} from "../dashboard/dashboard";
import {ReviewTable} from "../review-table/review-table";
import { EditMovieReviewForm } from '../edit-movie-review-form/edit-movie-review-form';
import { Router } from '@angular/router';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-edit-movie-review-page',
  imports: [Dashboard, ReviewTable, EditMovieReviewForm, Footer],
  templateUrl: './edit-movie-review-page.html',
  styleUrl: './edit-movie-review-page.scss',
})
export class EditMovieReviewPage {
  private router = inject(Router);
  mode = input<string>('Add New Movie Review');
  backSelected = output();

  onBackSelected() {
    // this.backSelected.emit();
    this.router.navigate(['movies']);
  }
}

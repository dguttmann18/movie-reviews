import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-movie-review-form',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-movie-review-form.html',
  styleUrl: './edit-movie-review-form.scss',
})
export class EditMovieReviewForm {
  reviewForm = new FormGroup({
    title: new FormControl<string>(""),
    yearOfRelease: new FormControl<number>(0),
    dateOfViewing: new FormControl<Date>(new Date()),
    rating: new FormControl<number>(0),
    company: new FormControl<string>(""),
    location: new FormControl<string>(""),
    review: new FormControl<string>("")
  });
}

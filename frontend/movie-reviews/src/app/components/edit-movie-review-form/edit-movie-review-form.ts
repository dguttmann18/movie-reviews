import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CompanyChosen } from '../company-chosen/company-chosen';

@Component({
  selector: 'app-edit-movie-review-form',
  imports: [ReactiveFormsModule, CompanyChosen],
  templateUrl: './edit-movie-review-form.html',
  styleUrl: './edit-movie-review-form.scss',
})
export class EditMovieReviewForm {
  reviewForm = new FormGroup({
    title: new FormControl<string>(''),
    yearOfRelease: new FormControl<number>(0),
    dateOfViewing: new FormControl<Date>(new Date()),
    rating: new FormControl<number>(0),
    companyList: new FormControl<string[]>([]),
    company: new FormControl<string>(''),
    location: new FormControl<string>(''),
    review: new FormControl<string>(''),
  });

  getCompany() {
    console.log('Getting company: ', this.reviewForm.controls.companyList.value);
    return this.reviewForm.controls.companyList.value;
  }

  addCompany() {
    console.log('Adding new company: ', this.reviewForm.controls.company.value);
    this.reviewForm.controls.companyList.setValue([
      ...(this.getCompany() || []),
      this.reviewForm.controls.company.value || '',
    ]);
    this.reviewForm.controls.company.setValue('');
  }
}

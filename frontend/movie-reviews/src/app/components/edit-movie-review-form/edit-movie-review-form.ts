import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { OptionTag } from '../option-tag/option-tag.component';

import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MovieService } from '../../services/movie.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-edit-movie-review-form',
  imports: [
    ReactiveFormsModule,
    OptionTag,

    MatDatepickerModule,
    MatFormFieldModule,
    MatInputModule,
  ],
  templateUrl: './edit-movie-review-form.html',
  styleUrl: './edit-movie-review-form.scss',
})
export class EditMovieReviewForm {
  private movieService = inject(MovieService);

  private companies = toSignal(this.movieService.getCompany(), { initialValue: [] });
  private locations = toSignal(this.movieService.getLocations(), { initialValue: [] });

  reviewForm = new FormGroup({
    title: new FormControl<string>(''),
    yearOfRelease: new FormControl<number>(0),
    dateOfViewing: new FormControl<Date>(new Date(), {
      nonNullable: true,
    }),
    rating: new FormControl<number>(0),
    companyList: new FormControl<string[]>(['Danny', 'Ann', 'Max', 'Michelle', 'Barry']),
    company: new FormControl<string>(''),
    location: new FormControl<string>(''),
    review: new FormControl<string>(''),
  });

  companyAddForm = new FormGroup({
    name: new FormControl<string>('', { nonNullable: true }),
  });

  getDateOfViewing() {
    return this.reviewForm.controls.dateOfViewing.value;
  }

  submitNewCompanyName() {
    console.log('Inside submit new company');
    const companyName = this.companyAddForm.controls.name.value;
    this.addCompany(companyName);
    this.companyAddForm.controls.name.setValue('');
  }

  getCompanyData(): string[] {
    return this.companies();
  }

  getLocationData(): string[] {
    return this.locations();
  }

  getCompany(): string[] {
    return this.reviewForm.controls.companyList.value!;
  }

  addCompany(companyName: string): void {
    this.reviewForm.controls.companyList.setValue([...this.getCompany(), companyName]);
  }

  addSelectedCompany(newCompany: string) {
    this.reviewForm.controls.companyList.setValue([...(this.getCompany() || []), newCompany]);
  }

  removeCompany(company: string) {
    const currentList = this.getCompany();
    const updatedList = currentList.filter((value) => value !== company);
    this.reviewForm.controls.companyList.setValue(updatedList);
  }

  setLocation(location: string) {
    this.reviewForm.controls.location.setValue(location);
  }

  isChosenCompany(company: string) {
    return this.reviewForm.controls.companyList.value?.includes(company);
  }

  isSpecifiedLocation(location: string) {
    return this.reviewForm.controls.location.value === location;
  }
}

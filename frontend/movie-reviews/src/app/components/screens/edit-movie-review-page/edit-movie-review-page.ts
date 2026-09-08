import { Component, ElementRef, HostListener, ViewChild, inject, input, output } from '@angular/core';
import {Dashboard} from "../../dashboard/dashboard";
import {ReviewTable} from "../../review-table/review-table";
import { EditMovieReviewForm } from '../../edit-movie-review-form/edit-movie-review-form';
import { Router } from '@angular/router';
import { Footer } from '../../shared/footer/footer';
import { MovieReview } from '../../../models/review.model';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { OptionTag } from '../../option-tag/option-tag.component';
import { MovieReviewsService } from '../../../services/movie-reviews.service';

@Component({
  selector: 'app-edit-movie-review-page',
  imports: [
    Dashboard,
    ReviewTable,
    EditMovieReviewForm,
    Footer,
    FormsModule,
    OptionTag,
    ReactiveFormsModule,
  ],
  templateUrl: './edit-movie-review-page.html',
  styleUrl: './edit-movie-review-page.scss',
})
export class EditMovieReviewPage {
  private router = inject(Router);

  private movieReviewService = inject(MovieReviewsService);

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

  mode = input<string>('Add New Movie Review');
  data = input<MovieReview>();

  backSelected = output();

  onBackSelected() {
    // this.backSelected.emit();
    this.router.navigate(['movies']);
  }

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

  getCompanyData() {
    return this.movieReviewService.getCompany();
  }

  getLocationData() {
    return this.movieReviewService.getLocations();
  }

  getCompany(): string[] {
    return this.reviewForm.controls.companyList.value!;
  }

  addCompany(companyName: string): void {
    if (!this.reviewForm.controls.companyList.value?.includes(companyName)) {
      this.reviewForm.controls.companyList.setValue([...this.getCompany(), companyName]);
    }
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

  locationDropdownOpen = false;

  @ViewChild('locationWrapper') locationWrapper?: ElementRef<HTMLElement>;

  openLocationDropdown() {
    this.locationDropdownOpen = true;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (!this.locationDropdownOpen) {
      return;
    }
    const clickedInsideWrapper = this.locationWrapper?.nativeElement.contains(event.target as Node);
    if (!clickedInsideWrapper) {
      this.locationDropdownOpen = false;
    }
  }

  selectLocation(location: string) {
    this.setLocation(location);
    this.locationDropdownOpen = false;
  }

  getFilteredLocations(): string[] {
    const query = (this.reviewForm.controls.location.value || '').trim().toLowerCase();
    if (!query) {
      return this.getLocationData();
    }
    return this.getLocationData().filter((location) => location.toLowerCase().includes(query));
  }
}

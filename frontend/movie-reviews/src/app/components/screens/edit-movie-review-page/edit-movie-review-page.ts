import {
  Component,
  effect,
  ElementRef,
  HostListener,
  inject,
  input,
  output,
  ViewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { MovieReview } from '../../../models/review.model';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { OptionTag } from '../../option-tag/option-tag.component';
import { MovieService } from '../../../services/movie.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { ToastService } from '../../../services/toast.service';
import { errorMessage } from '../../../utils/http-error';

@Component({
  selector: 'app-edit-movie-review-page',
  imports: [FormsModule, OptionTag, ReactiveFormsModule],
  templateUrl: './edit-movie-review-page.html',
  styleUrl: './edit-movie-review-page.scss',
})
export class EditMovieReviewPage {
  private router = inject(Router);
  private movieService = inject(MovieService);
  private toastService = inject(ToastService);

  data = input<MovieReview>();

  private companies = toSignal(this.movieService.getCompany(), { initialValue: [] });
  private locations = toSignal(this.movieService.getLocations(), { initialValue: [] });

  backSelected = output();

  reviewForm = new FormGroup({
    id: new FormControl<number>(0, { nonNullable: true }),
    title: new FormControl<string>('', { nonNullable: true }),
    yearOfRelease: new FormControl<number>(0, { nonNullable: true }),
    dateOfViewing: new FormControl<string>(this.formatDate(new Date()), { nonNullable: true }),
    rating: new FormControl<number>(0, { nonNullable: true }),
    company: new FormControl<string[]>([], { nonNullable: true }),
    location: new FormControl<string>('', { nonNullable: true }),
    review: new FormControl<string>('', { nonNullable: true }),
  });

  constructor() {
    effect(() => {
      const review = this.data();

      if (!review) {
        return;
      }

      this.reviewForm.patchValue({
        id: review.id,
        title: review.title,
        yearOfRelease: review.yearOfRelease,
        dateOfViewing: review.dateOfViewing,
        rating: review.rating,
        company: review.company,
        location: review.location,
        review: review.review,
      });
    });
  }

  private formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  saveReview(): void {
    if (this.reviewForm.invalid) {
      this.reviewForm.markAllAsTouched();
      return;
    }

    const review = this.reviewForm.getRawValue();
    const existingReview = this.data();

    if (existingReview) {
      this.movieService.updateReview(review).subscribe({
        next: (saved) => {
          this.toastService.show(`"${saved.title}" was updated.`, 'success');
          this.router.navigate(['movies']);
        },
        error: (error) => {
          this.toastService.show(`Review update failed. ${errorMessage(error)}`, 'error', 5000);
        },
      });

      return;
    }

    this.movieService.createReview(review).subscribe({
      next: (saved) => {
        this.toastService.show(`"${saved.title}" was saved.`, 'success');
        this.router.navigate(['movies']);
      },
      error: (error) => {
        this.toastService.show(`Review saving failed. ${errorMessage(error)}`, 'error', 5000);
      },
    });
  }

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

  getCompanyData(): string[] {
    return this.companies();
  }

  getLocationData(): string[] {
    return this.locations();
  }

  getCompany(): string[] {
    return this.reviewForm.controls.company.value!;
  }

  addCompany(companyName: string): void {
    if (!this.reviewForm.controls.company.value?.includes(companyName)) {
      this.reviewForm.controls.company.setValue([...this.getCompany(), companyName]);
    }
  }

  addSelectedCompany(newCompany: string) {
    this.reviewForm.controls.company.setValue([...(this.getCompany() || []), newCompany]);
  }

  removeCompany(company: string) {
    const currentList = this.getCompany();
    const updatedList = currentList.filter((value) => value !== company);
    this.reviewForm.controls.company.setValue(updatedList);
  }

  setLocation(location: string) {
    this.reviewForm.controls.location.setValue(location);
  }

  isChosenCompany(company: string) {
    return this.reviewForm.controls.company.value?.includes(company);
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

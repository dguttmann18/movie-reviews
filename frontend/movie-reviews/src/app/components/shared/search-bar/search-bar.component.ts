import { Component, output } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { debounceTime } from 'rxjs';

const SEARCH_DEBOUNCE_MS = 300;

@Component({
  selector: 'app-search-bar',
  imports: [ReactiveFormsModule],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.scss',
})
export class SearchBar {
  value = output<string>();

  searchForm = new FormGroup({
    searchValue: new FormControl('', { nonNullable: true }),
  });

  constructor() {
    // Search as you type, once the user pauses for a moment.
    this.searchForm.controls.searchValue.valueChanges
      .pipe(debounceTime(SEARCH_DEBOUNCE_MS), takeUntilDestroyed())
      .subscribe((value) => this.value.emit(value));
  }

  /** Enter searches straight away instead of waiting for the debounce. */
  runSearch() {
    this.value.emit(this.searchForm.controls.searchValue.value);
  }

  isSearchClear() {
    return this.searchForm.controls.searchValue.value === '';
  }

  clearSearch() {
    // Let the change go through valueChanges too, so a pending debounced value can't
    // fire afterwards with the old text. The parent ignores the repeated ''.
    this.searchForm.controls.searchValue.setValue('');
    this.value.emit('');
  }
}

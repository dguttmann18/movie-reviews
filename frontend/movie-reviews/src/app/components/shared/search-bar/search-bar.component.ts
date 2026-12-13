import { Component, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule} from "@angular/forms";

@Component({
  selector: 'app-search-bar',
  imports: [ReactiveFormsModule],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.scss',
})
export class SearchBar {
  value = output<string>();

  searchForm: FormGroup = new FormGroup({
    searchValue: new FormControl(''),
  });

  runSearch() {
    this.value.emit(this.searchForm.controls['searchValue'].value);
  }

  isSearchClear() {
    return this.searchForm.controls['searchValue'].value === '';
  }

  clearSearch() {
    this.searchForm.controls['searchValue'].setValue('');
    this.value.emit('');
  }
}

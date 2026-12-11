import { Component, output } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule} from "@angular/forms";

@Component({
  selector: 'app-seach-bar',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './seach-bar.html',
  styleUrl: './seach-bar.scss',
})
export class SeachBar {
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
  }
}

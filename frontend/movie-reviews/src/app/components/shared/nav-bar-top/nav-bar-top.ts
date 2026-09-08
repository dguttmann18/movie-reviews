import { Component, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-nav-bar-top',
  imports: [ReactiveFormsModule],
  templateUrl: './nav-bar-top.html',
  styleUrl: './nav-bar-top.scss',
})
export class NavBarTop {
  newReviewClicked = output();

  searchForm: FormGroup = new FormGroup({
    searchValue: new FormControl(''),
  });

  newReviewSubmit() {
    this.newReviewClicked.emit();
  }
}

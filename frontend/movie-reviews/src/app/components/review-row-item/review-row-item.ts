import { Component, input, output } from '@angular/core';
import { MovieRow } from '../../models/review.model';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-review-row-item',
  imports: [DatePipe],
  templateUrl: './review-row-item.html',
  styleUrl: './review-row-item.scss',
})
export class ReviewRowItem {
  row = input.required<MovieRow>();
  selected = output();

  onSelected() {
    this.selected.emit();
  }

}


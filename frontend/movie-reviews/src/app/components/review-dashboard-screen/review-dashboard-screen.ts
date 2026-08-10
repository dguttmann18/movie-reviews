import { Component, inject, output } from '@angular/core';
import { MovieService } from '../../services/movies.service';
import { ReviewTable } from '../review-table/review-table';
import { MovieRow } from '../../models/movie-row.model';
import { Footer } from '../footer/footer';
import { ReactiveFormsModule } from '@angular/forms';
import { SeachBar } from '../seach-bar/seach-bar';
import { Router } from '@angular/router';

@Component({
  selector: 'app-review-dashboard-screen',
  imports: [ReviewTable, Footer, ReactiveFormsModule, SeachBar],
  templateUrl: './review-dashboard-screen.html',
  styleUrl: './review-dashboard-screen.scss',
})
export class ReviewDashboardScreen {
  private movieService = inject(MovieService);
  private router = inject(Router);
  // screenName = input.required<PageType>();
  // viewSelected = output<number>();
  // newReviewSelected = output();

  movieStats: DashboardCardModel[] = this.movieService.getMovieStates();
  movieHeadings = this.movieService.getTableHeadings();
  movieRows: MovieRow[] = this.movieService.getRowData();
  expanded: boolean = true;
  toggleLabel: string = 'Collapse';

  toggleExpanded(): void {
    this.expanded = !this.expanded;
    this.toggleLabel = this.toggleLabel === 'Collapse' ? 'Expand' : 'Collapse';
  }

  // onViewSelect(id: number) {
  //   this.viewSelected.emit(id);
  // }
  //
  // onNewReviewSelected() {
  //   this.newReviewSelected.emit();
  // }

  newReviewClicked = output();

  newReviewSubmit() {
    // this.newReviewClicked.emit();
    this.router.navigate(['movies/new']);
  }
}

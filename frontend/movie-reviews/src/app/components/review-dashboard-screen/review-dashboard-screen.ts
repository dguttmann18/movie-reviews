import { Component, input, inject, output } from '@angular/core';
import { MovieService } from '../../services/movies.service';
import { DashboardCard } from '../dashboard-card/dashboard-card';
import { Dashboard } from '../dashboard/dashboard';
import { ReviewTable } from '../review-table/review-table';
import { MovieRow } from '../../models/movie-row.model';
import { PageType } from '../screen-center/screen-center';

@Component({
  selector: 'app-review-dashboard-screen',
  imports: [DashboardCard, Dashboard, ReviewTable],
  templateUrl: './review-dashboard-screen.html',
  styleUrl: './review-dashboard-screen.scss',
})
export class ReviewDashboardScreen {
  private movieService = inject(MovieService);
  screenName = input.required<PageType>();
  viewSelected = output<number>();
  newReviewSelected = output();

  movieStats: DashboardCardModel[] = this.movieService.getMovieStates();
  movieHeadings = this.movieService.getTableHeadings();
  movieRows: MovieRow[] = this.movieService.getRowData();
  expanded: boolean = true;
  toggleLabel: string = 'Collapse';

  toggleExpanded(): void {
    this.expanded = !this.expanded;
    this.toggleLabel = this.toggleLabel === 'Collapse' ? 'Expand' : 'Collapse';
  }

  onViewSelect(id: number) {
    this.viewSelected.emit(id);
  }

  onNewReviewSelected() {
    this.newReviewSelected.emit();
  }
}

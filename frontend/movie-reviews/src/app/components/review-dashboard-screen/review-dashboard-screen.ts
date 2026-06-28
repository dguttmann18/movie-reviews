import { Component, input, inject } from '@angular/core';
import { MovieService } from '../../services/movies.service';
import { DashboardCard } from '../dashboard-card/dashboard-card';
import { Dashboard } from '../dashboard/dashboard';
import { ReviewTable } from '../review-table/review-table';
import { MovieRow } from '../../models/movie-row.model';

@Component({
  selector: 'app-review-dashboard-screen',
  imports: [DashboardCard, Dashboard, ReviewTable],
  templateUrl: './review-dashboard-screen.html',
  styleUrl: './review-dashboard-screen.scss',
})
export class ReviewDashboardScreen {
  private movieService = inject(MovieService);
  screenName = input.required<string>();

  movieStats: DashboardCardModel[] = this.movieService.getMovieStates();
  movieHeadings = this.movieService.getTableHeadings();
  movieRows: MovieRow[] = this.movieService.getRowData();
}

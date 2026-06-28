import { Component, input, inject } from '@angular/core';
import { MovieService } from '../../services/movies.service';
import { DashboardCard } from '../dashboard-card/dashboard-card';
import { Dashboard } from '../dashboard/dashboard';

@Component({
  selector: 'app-review-dashboard-screen',
  imports: [DashboardCard, Dashboard],
  templateUrl: './review-dashboard-screen.html',
  styleUrl: './review-dashboard-screen.scss',
})
export class ReviewDashboardScreen {
  private movieService = inject(MovieService);
  screenName = input.required<string>();
  movieStats: DashboardCardModel[] = this.movieService.getMovieStates();
}

import { Routes } from '@angular/router';
import { MovieReviewDashboardScreen } from './components/screens/movie-review-dashboard-screen/movie-review-dashboard-screen';
import { EditMovieReviewPage } from './components/screens/edit-movie-review-page/edit-movie-review-page';
import { movieReviewResolver } from './resolvers/movie-review.resolver';
import { DashboardScreen } from './components/screens/dashboard-screen/dashboard-screen.component';
import { movieStats } from './data/dashboard-card.data';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
  {
    path: 'dashboard',
    component: DashboardScreen,
    data: {
      movieStats: movieStats,
    }
  },
  {
    path: 'movies',
    component: MovieReviewDashboardScreen,
  },
  {
    path: 'movies/new',
    component: EditMovieReviewPage,
  },
  {
    path: 'movies/:id',
    component: EditMovieReviewPage,
    resolve: {
      data: movieReviewResolver,
    },
  },
];

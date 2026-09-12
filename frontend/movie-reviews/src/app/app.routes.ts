import { Routes } from '@angular/router';
import { MovieReviewDashboardScreen } from './components/screens/movie-review-dashboard-screen/movie-review-dashboard-screen';
import { EditMovieReviewPage } from './components/screens/edit-movie-review-page/edit-movie-review-page';
import { movieReviewResolver } from './resolvers/movie-review.resolver';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
  {
    path: 'dashboard',
    component: MovieReviewDashboardScreen,
    data: {
      screenName: 'Movies',
    },
  },
  {
    path: 'movies',
    component: MovieReviewDashboardScreen,
    data: {
      screenName: 'Movies',
    },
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

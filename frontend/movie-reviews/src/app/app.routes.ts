import { Routes } from '@angular/router';
import { ReviewDashboardScreen } from './components/review-dashboard-screen/review-dashboard-screen';
import { EditMovieReviewPage } from './components/edit-movie-review-page/edit-movie-review-page';
import { Dashboard } from './components/dashboard/dashboard';
import { ReviewScreen } from './components/review-screen/review-screen';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
  {
    path: 'dashboard',
    component: ReviewDashboardScreen,
    data: {
      screenName: 'Movies',
    },
  },
  {
    path: 'movies',
    component: ReviewDashboardScreen,
    data: {
      screenName: 'Movies',
    },
  },
  {
    path: 'movies/new',
    component: EditMovieReviewPage
  },
  {
    path: 'movies/:id',
    component: ReviewScreen
  }
];

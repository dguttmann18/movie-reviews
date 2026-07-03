import { Component } from '@angular/core';
import { NavBarLeft } from '../nav-bar-left/nav-bar-left';
import { RouterOutlet } from '@angular/router';
import { ReviewDashboardScreen } from '../review-dashboard-screen/review-dashboard-screen';
import { EditMovieReviewPage } from '../edit-movie-review-page/edit-movie-review-page';
import { Footer } from '../footer/footer';

export type PageType = 'Movies' | 'Plays' | 'Books' | 'Lists' | 'Dashboard';

@Component({
  selector: 'app-screen-center',
  imports: [NavBarLeft, RouterOutlet, ReviewDashboardScreen, EditMovieReviewPage, Footer],
  templateUrl: './screen-center.html',
  styleUrl: './screen-center.scss',
})
export class ScreenCenter {
  currentPage: PageType = 'Movies';
  onDashboard: boolean = true;
  reviewId?: number;

  changePage(pageName: PageType) {
    this.currentPage = pageName;
  }

  newReviewPage() {
    this.onDashboard = false;
  }

  viewReviewPage(id: number) {
    this.reviewId = id;
  }

  onBackSelected() {
    this.onDashboard = true;
  }
}

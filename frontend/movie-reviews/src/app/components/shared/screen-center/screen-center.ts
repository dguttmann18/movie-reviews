import { Component } from '@angular/core';
import { NavBarLeft } from '../nav-bar-left/nav-bar-left';
import { RouterOutlet } from '@angular/router';
import { Footer } from '../footer/footer';
import { Toast } from '../../toasts/toast/toast';

export type PageType = 'Movies' | 'Plays' | 'Books' | 'Lists' | 'Dashboard';

@Component({
  selector: 'app-screen-center',
  imports: [NavBarLeft, RouterOutlet, Footer, Toast],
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

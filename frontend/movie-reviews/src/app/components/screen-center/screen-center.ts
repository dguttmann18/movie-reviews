import { Component } from '@angular/core';
import { NavBarLeft } from '../nav-bar-left/nav-bar-left';
import { RouterOutlet } from '@angular/router';
import { ReviewDashboardScreen } from '../review-dashboard-screen/review-dashboard-screen';

@Component({
  selector: 'app-screen-center',
  imports: [NavBarLeft, RouterOutlet, ReviewDashboardScreen],
  templateUrl: './screen-center.html',
  styleUrl: './screen-center.scss',
})
export class ScreenCenter {
  currentPage: string = "Movies";

  changePage(pageName: string) {
    this.currentPage = pageName;
  }

}

import { Component, HostListener, signal } from '@angular/core';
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

  /** Whether the slide-in menu is open. Only matters on small screens. */
  menuOpen = signal(false);

  changePage(pageName: PageType) {
    this.currentPage = pageName;
    // Picking a page on a phone should also close the menu, so the page is visible.
    this.closeMenu();
  }

  toggleMenu() {
    this.menuOpen.update((open) => !open);
  }

  @HostListener('document:keydown.escape')
  closeMenu() {
    this.menuOpen.set(false);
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

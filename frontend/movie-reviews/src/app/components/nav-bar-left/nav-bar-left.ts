import { Component, EventEmitter, output } from '@angular/core';
import { NgClass } from '@angular/common';
import { isActive } from '@angular/router';
import { PageType } from '../screen-center/screen-center';

@Component({
  selector: 'app-nav-bar-left',
  imports: [NgClass],
  templateUrl: './nav-bar-left.html',
  styleUrl: './nav-bar-left.scss',
})
export class NavBarLeft {
  activePage: PageType = 'Movies';
  currentPage = output<PageType>();

  isActivePage(pageName: string) {
    return this.activePage === pageName;
  }

  changePage(pageName: PageType) {
    this.activePage = pageName;
    this.currentPage.emit(this.activePage);
  }

}

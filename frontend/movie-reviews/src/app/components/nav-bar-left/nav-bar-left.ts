import { Component, EventEmitter, output } from '@angular/core';
import { NgClass } from '@angular/common';
import { isActive } from '@angular/router';

@Component({
  selector: 'app-nav-bar-left',
  imports: [NgClass],
  templateUrl: './nav-bar-left.html',
  styleUrl: './nav-bar-left.scss',
})
export class NavBarLeft {
  activePage: string = 'Movies';
  currentPage = output<string>();

  isActivePage(pageName: string) {
    return this.activePage === pageName;
  }

  changePage(pageName: string) {
    this.activePage = pageName;
    this.currentPage.emit(this.activePage);
  }

}

import { Component, EventEmitter, input, output } from '@angular/core';
import { NgClass } from '@angular/common';
import { isActive } from '@angular/router';
import { PageType } from '../screen-center/screen-center';
import { MenuItem } from '../menu-item/menu-item';

@Component({
  selector: 'app-nav-bar-left',
  imports: [NgClass, MenuItem],
  templateUrl: './nav-bar-left.html',
  styleUrl: './nav-bar-left.scss',
})
export class NavBarLeft {
  /** On small screens the menu is hidden off to the left; true slides it in. */
  open = input(false);

  activePage: PageType = 'Dashboard';
  currentPage = output<PageType>();
  toggleOn: boolean = false;

  toggle(): void {
    this.toggleOn = !this.toggleOn;
  }

  isActivePage(pageName: string) {
    return this.activePage === pageName;
  }

  changePage(pageName: PageType) {
    this.activePage = pageName;
    this.currentPage.emit(this.activePage);
  }
}

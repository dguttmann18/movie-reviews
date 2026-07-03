import { Component, input, InputSignal, output } from '@angular/core';
import { NgClass } from '@angular/common';
import { PageType } from '../screen-center/screen-center';

@Component({
  selector: 'app-menu-item',
  imports: [NgClass],
  templateUrl: './menu-item.html',
  styleUrl: './menu-item.scss',
})
export class MenuItem {
  img = input<string>();
  text = input.required<PageType>();
  activePage = input.required<PageType>();
  pageChange = output<PageType>();


  changePage() {
    this.pageChange.emit(this.text());

  }

  isActivePage(page: PageType) {
    return page === this.activePage();
  }
}

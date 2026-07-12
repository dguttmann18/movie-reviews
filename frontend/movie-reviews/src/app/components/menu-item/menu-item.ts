import { Component, inject, input, InputSignal, output } from '@angular/core';
import { NgClass } from '@angular/common';
import { PageType } from '../screen-center/screen-center';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu-item',
  imports: [NgClass],
  templateUrl: './menu-item.html',
  styleUrl: './menu-item.scss',
})
export class MenuItem {
  private router = inject(Router);
  img = input<string>();
  text = input.required<PageType>();
  activePage = input.required<PageType>();
  pageChange = output<PageType>();


  changePage() {
    this.pageChange.emit(this.text());
    this.router.navigate(['/' + this.text().toLocaleLowerCase()]);
  }

  isActivePage(page: PageType) {
    return page === this.activePage();
  }
}

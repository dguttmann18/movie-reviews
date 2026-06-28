import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBarLeft } from './components/nav-bar-left/nav-bar-left';
import { NavBarTop } from './components/nav-bar-top/nav-bar-top';
import { Footer } from './components/footer/footer';
import { ScreenCenter } from './components/screen-center/screen-center';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavBarLeft, NavBarTop, Footer, ScreenCenter],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('movie-reviews');
}

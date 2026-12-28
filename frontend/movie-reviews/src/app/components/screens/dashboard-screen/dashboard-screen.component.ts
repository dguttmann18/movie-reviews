import { Component, input, OnInit } from '@angular/core';
import { DashboardCard } from '../../cards/dashboard-card/dashboard-card';

@Component({
  selector: 'app-dashboard-screen',
  imports: [DashboardCard],
  templateUrl: './dashboard-screen.component.html',
  styleUrl: './dashboard-screen.component.scss',
})
export class DashboardScreen {
  movieStats = input.required<DashboardCardModel[]>();
  period = input.required<string>();

  printStats(): void {
    console.log('Movie stats: ' + this.movieStats());
  }
}

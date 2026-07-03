import { Component, input } from '@angular/core';
import { DashboardCard } from '../dashboard-card/dashboard-card';

@Component({
  selector: 'app-dashboard',
  imports: [DashboardCard],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  movieStats = input.required<DashboardCardModel[]>();
  period = input.required<string>();
}

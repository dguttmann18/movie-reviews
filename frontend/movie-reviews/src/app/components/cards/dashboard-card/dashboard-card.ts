import { Component, input } from '@angular/core';

@Component({
  selector: 'app-dashboard-screen-card',
  imports: [],
  templateUrl: './dashboard-card.html',
  styleUrl: './dashboard-card.scss',
})
export class DashboardCard {
  data = input.required<DashboardCardModel>();
}

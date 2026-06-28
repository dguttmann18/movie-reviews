import { Injectable } from '@angular/core';
import { movieStats } from '../data/dashboard-card.data';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  getMovieStates() {
    return movieStats;
  }
}

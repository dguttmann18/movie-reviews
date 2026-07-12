import { Component, input } from '@angular/core';

@Component({
  selector: 'app-company-chosen',
  imports: [],
  templateUrl: './company-chosen.html',
  styleUrl: './company-chosen.scss',
})
export class CompanyChosen {
  name = input.required<string>();

}

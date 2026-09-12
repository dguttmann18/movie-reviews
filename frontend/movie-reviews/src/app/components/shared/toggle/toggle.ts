import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-toggle',
  imports: [],
  templateUrl: './toggle.html',
  styleUrl: './toggle.scss',
})
export class Toggle {
  label = input<string>();
  initialValue = input<boolean>(true);
  value = output<boolean>();

  active: boolean = this.initialValue();

  toggleActive(){
    this.active = !this.active;
    this.value.emit(this.active);
  }




}

import { Component, input, linkedSignal, output } from '@angular/core';

@Component({
  selector: 'app-toggle',
  imports: [],
  templateUrl: './toggle.html',
  styleUrl: './toggle.scss',
})
export class Toggle {
  label = input<string>();
  initialValue = input<boolean>();
  value = output<boolean>();

  // active = this.initialValue();
  active = linkedSignal(() => this.initialValue() ?? false);

  toggleActive(){
    // this.active = !this.active;
    // this.value.emit(this.active);

    this.active.update(v => !v);
    this.value.emit(this.active());
  }





}

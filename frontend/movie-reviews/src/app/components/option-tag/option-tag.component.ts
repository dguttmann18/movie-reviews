import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-option-tag',
  imports: [],
  templateUrl: './option-tag.component.html',
  styleUrl: './option-tag.component.scss',
})
export class OptionTag {
  name = input.required<string>();
  selected = output<string>();

  onSelect() {
    this.selected.emit(this.name());
  }
}

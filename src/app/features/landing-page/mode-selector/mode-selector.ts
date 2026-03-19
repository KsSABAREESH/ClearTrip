import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-mode-selector',
  imports: [CommonModule],
  templateUrl: './mode-selector.html',
  styleUrl: './mode-selector.css',
})
export class ModeSelector {
  selected = 'flights';

  select(option: string) {
    this.selected = option;
  }
}

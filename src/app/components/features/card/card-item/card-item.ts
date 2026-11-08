import { Component, input, InputSignal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Cat } from '../../../../types/Cat.interface';

@Component({
  imports: [MatButtonModule, MatCardModule],
  selector: 'app-card-item',
  styleUrl: './card-item.scss',
  templateUrl: './card-item.html',
})
export class CardItem {
  readonly cat: InputSignal<Cat> = input.required<Cat>();
}

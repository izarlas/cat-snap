import { Component } from '@angular/core';
import { CardItem } from '../../features/card/card-item/card-item';

@Component({
  imports: [CardItem],
  selector: 'app-card-layout',
  styleUrl: './card-layout.css',
  templateUrl: './card-layout.html',
})
export class CardLayout {}

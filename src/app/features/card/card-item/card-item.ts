import { Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  imports: [MatButtonModule, MatCardModule],
  selector: 'app-card-item',
  styleUrl: './card-item.scss',
  templateUrl: './card-item.html',
})
export class CardItem {
  catName = signal('Cat name');
  catImage = signal('https:');
  catDescription = signal('Description about the cat');
  catBreedInfo = signal('Cat breed info');
}

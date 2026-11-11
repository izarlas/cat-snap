import { Component, inject, OnInit } from '@angular/core';
import { CatsService } from '../../services/cats.service';
import { CardItem } from '../../components/features/card/card-item/card-item';
import { CatsStore } from '../../store/cats/cats.store';
import { Loading } from '../../components/shared/loading/loading';

@Component({
  imports: [CardItem, Loading],
  selector: 'app-card-layout',
  styleUrl: './card-layout.scss',
  templateUrl: './card-layout.html',
})
export class CardLayout implements OnInit {
  private readonly catsService = inject(CatsService);

  catsStore = inject(CatsStore);

  ngOnInit(): void {
    this.catsStore.loadCats();
  }
}

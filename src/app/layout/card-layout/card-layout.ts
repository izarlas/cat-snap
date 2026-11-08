import { Component, inject, Signal } from '@angular/core';
import { CardItem } from '../../features/card/card-item/card-item';
import { Cat } from '../../types/Cat.interface';
import { CatsService } from '../../services/cats-service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  imports: [CardItem],
  selector: 'app-card-layout',
  styleUrl: './card-layout.scss',
  templateUrl: './card-layout.html',
})
export class CardLayout {
  private readonly catsService = inject(CatsService);

  readonly cats: Signal<Cat[]> = toSignal(this.catsService.getCats(), { initialValue: [] });
}

import { Component, input, output } from '@angular/core';
import { Premiere } from '../../models/premiere.model';

@Component({
  selector: 'app-premiere-card',
  standalone: true,
  templateUrl: './premiere-card.component.html',
  styleUrl: './premiere-card.component.css',
})
export class PremiereCardComponent {
  premiere = input.required<Premiere>();
  genreSelected = output<string>();

  ratingPercentage(): number | null {
    const rating = this.premiere().rating;
    return rating !== null ? Math.round(rating * 10) : null;
  }

  onGenreClick(genre: string): void {
    this.genreSelected.emit(genre);
  }
}

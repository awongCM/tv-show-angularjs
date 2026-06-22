import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { PremiereCardComponent } from './components/premiere-card/premiere-card.component';
import { PremiereFiltersComponent } from './components/premiere-filters/premiere-filters.component';
import { OrderField, Premiere } from './models/premiere.model';
import { PremieresService } from './services/premieres.service';

@Component({
  selector: 'app-root',
  imports: [PremiereFiltersComponent, PremiereCardComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  private readonly premieresService = inject(PremieresService);

  premieres = signal<Premiere[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  filterText = signal('');
  genreFilter = signal<string | null>(null);
  orderField = signal<OrderField>('Air Date');
  orderReverse = signal(false);

  readonly orderFields: OrderField[] = ['Air Date', 'Rating'];

  availableGenres = computed(() => {
    const genres = new Set<string>();
    for (const premiere of this.premieres()) {
      for (const genre of premiere.genres) {
        genres.add(genre);
      }
    }
    return [...genres].sort();
  });

  filteredPremieres = computed(() => {
    let results = this.premieres();

    const text = this.filterText().toLowerCase().trim();
    if (text) {
      results = results.filter(
        (premiere) =>
          premiere.showTitle.toLowerCase().includes(text) ||
          premiere.episodeTitle.toLowerCase().includes(text) ||
          (premiere.overview?.toLowerCase().includes(text) ?? false)
      );
    }

    const genre = this.genreFilter();
    if (genre) {
      results = results.filter((premiere) => premiere.genres.includes(genre));
    }

    const field = this.orderField();
    const reverse = this.orderReverse();

    return [...results].sort((a, b) => {
      let comparison = 0;

      if (field === 'Air Date') {
        comparison = a.firstAired.localeCompare(b.firstAired);
      } else {
        const ratingA = a.rating ?? -1;
        const ratingB = b.rating ?? -1;
        comparison = ratingA - ratingB;
      }

      return reverse ? -comparison : comparison;
    });
  });

  ngOnInit(): void {
    this.premieresService.getPremieres(30).subscribe({
      next: (data) => {
        this.premieres.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load TV schedule. Please try again later.');
        this.loading.set(false);
      },
    });
  }

  onGenreSelected(genre: string): void {
    this.genreFilter.set(genre);
  }
}

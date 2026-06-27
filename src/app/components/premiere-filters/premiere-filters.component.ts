import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { OrderField } from '../../models/premiere.model';

@Component({
  selector: 'app-premiere-filters',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './premiere-filters.component.html',
  styleUrl: './premiere-filters.component.css',
})
export class PremiereFiltersComponent {
  availableGenres = input<string[]>([]);
  orderFields = input<OrderField[]>(['Air Date', 'Rating']);

  filterText = input('');
  genreFilter = input<string | null>(null);
  orderField = input<OrderField>('Air Date');
  orderReverse = input(false);

  filterTextChange = output<string>();
  genreFilterChange = output<string | null>();
  orderFieldChange = output<OrderField>();
  orderReverseChange = output<boolean>();
}

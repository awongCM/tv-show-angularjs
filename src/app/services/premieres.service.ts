import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { forkJoin, map, Observable } from 'rxjs';
import { Premiere, TvmazeScheduleItem } from '../models/premiere.model';

@Injectable({ providedIn: 'root' })
export class PremieresService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://api.tvmaze.com';

  getPremieres(days = 30): Observable<Premiere[]> {
    const dates = this.getDateRange(days);
    const requests = dates.map((date) =>
      this.http.get<TvmazeScheduleItem[]>(`${this.apiUrl}/schedule`, {
        params: { country: 'US', date },
      })
    );

    return forkJoin(requests).pipe(
      map((results) => {
        const seen = new Set<number>();
        const premieres: Premiere[] = [];

        for (const dayResults of results) {
          for (const item of dayResults) {
            if (!seen.has(item.id)) {
              seen.add(item.id);
              premieres.push(this.toPremiere(item));
            }
          }
        }

        return premieres;
      })
    );
  }

  private toPremiere(item: TvmazeScheduleItem): Premiere {
    const network =
      item.show.network?.name ?? item.show.webChannel?.name ?? 'Unknown';

    return {
      id: item.id,
      date: item.airdate.replace(/-/g, ''),
      showTitle: item.show.name,
      episodeTitle: item.name,
      overview: item.summary,
      imageUrl:
        item.image?.medium ??
        item.show.image?.medium ??
        null,
      rating: item.rating.average,
      airDays: item.show.schedule.days.join(', ') || 'TBA',
      airTime: item.show.schedule.time || item.airtime || 'TBA',
      network,
      season: item.season,
      genres: item.show.genres,
      firstAired: item.airstamp || item.airdate,
    };
  }

  private getDateRange(days: number): string[] {
    const dates: string[] = [];
    const today = new Date();

    for (let i = 0; i < days; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date.toISOString().slice(0, 10));
    }

    return dates;
  }
}

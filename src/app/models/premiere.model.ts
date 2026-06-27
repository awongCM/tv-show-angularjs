export interface TvmazeScheduleItem {
  id: number;
  name: string;
  season: number;
  number: number | null;
  airdate: string;
  airtime: string;
  airstamp: string;
  runtime: number | null;
  rating: { average: number | null };
  image: { medium: string; original: string } | null;
  summary: string | null;
  show: TvmazeShow;
}

export interface TvmazeShow {
  id: number;
  name: string;
  genres: string[];
  schedule: { time: string; days: string[] };
  network: { name: string } | null;
  webChannel: { name: string } | null;
  image: { medium: string; original: string } | null;
}

export interface Premiere {
  id: number;
  date: string;
  showTitle: string;
  episodeTitle: string;
  overview: string | null;
  imageUrl: string | null;
  rating: number | null;
  airDays: string;
  airTime: string;
  network: string;
  season: number;
  genres: string[];
  firstAired: string;
}

export type OrderField = 'Air Date' | 'Rating';

# TV Show Premieres (Modern)

A modernized TV schedule browser, rebuilt from the original AngularJS 1.0 demo.

## What's new

- **Angular 19** with standalone components and signals
- **TVMaze API** — free, no API key, HTTPS with CORS support
- **TypeScript** models and a dedicated `PremieresService`
- Loading and error states
- Original blue branding preserved

## Features

- Browse US TV episodes airing over the next 30 days
- Text filter on show title, episode title, and overview
- Genre filter via dropdown or clickable genre tags
- Sort by air date or rating (ascending/descending)

## Quick start

```bash
npm install
npm start
```

Open [http://localhost:4200](http://localhost:4200).

## Build

```bash
npm run build
```

Output goes to `dist/tv-premieres/`.

## Legacy app

The original AngularJS 1.0.7 version lives in [`legacy/`](legacy/). It used the deprecated Trakt.tv JSONP API and is kept for nostalgia and comparison.

## API

Data comes from the [TVMaze API](https://www.tvmaze.com/api):

```
GET https://api.tvmaze.com/schedule?country=US&date=YYYY-MM-DD
```

No API key required. Please respect TVMaze's rate limits.

# TV Show Premieres (Legacy)

Original demo TV show listing app using **AngularJS 1.0.7** (2013).

## Historical notes

- Fetched premiere data from the deprecated **Trakt.tv API v1** via JSONP
- Used Bootstrap 2 for layout
- No build step — plain HTML, CSS, and JavaScript

This version is preserved for comparison with the modern Angular rebuild in the repo root.

To run locally, serve this folder with any static file server:

```bash
npx serve legacy
```

Note: the Trakt v1 API is no longer available, so data loading will fail.

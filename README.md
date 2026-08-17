# Repositories Dashboard (static)

A lightweight tile-based dashboard that lists public GitHub repositories for the user `iamNarenA`. It fetches data from the GitHub REST API and displays tiles with name, description, language, stars, forks, and last-updated date.

## Files
- `index.html` — main page
- `styles.css` — styles
- `script.js` — fetch + render logic

## Usage
1. Clone or copy these files into a folder/repo.
2. Open `index.html` in a browser (no server required).
   - For live fetching from GitHub, the browser must be able to make outbound requests to api.github.com.
3. To change the target account, edit `username` in `script.js`.

## Deploy on GitHub Pages
1. Create a new repository (or use an existing one).
2. Push these files to the repo root (default branch).
3. Enable GitHub Pages in repository settings and set the source to the default branch root.
4. Visit `https://<your-username>.github.io/<repo-name>/`.

## Notes & enhancements
- This uses the unauthenticated GitHub REST API. For many requests or private repos, add authentication (personal access token) and pass it via the `Authorization` header in `script.js`.
- Enhancements you may want:
  - Show README snippet / topics / license.
  - Paginate if you have >100 repos.
  - Add caching or server-side proxy to avoid rate limits.
  - Add sorting by custom fields or filters (forks, archived, etc.).

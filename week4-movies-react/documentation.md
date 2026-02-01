# Documentation: Week 4 Movies Explorer

## Project Summary
Movies Explorer is a React (Vite) application that integrates with the Studio Ghibli public API to fetch and display movie data. It demonstrates client-side data handling patterns used in modern front-end development: async fetching, loading/error UI states, response normalization, and on-demand detail loading.

## Tech Stack
- React (JSX)
- Vite (dev server + build tool)
- Native Fetch API (HTTP requests)
- CSS (responsive grid + modal UI)

## API Details
Base URL:
- `https://ghibliapi.vercel.app`

Endpoints used:
- List films: `GET /films`
- Film details: `GET /films/:id`

## Folder Structure (Key Files)
- `src/App.jsx` — main page UI + search + selection state
- `src/api/ghibli.js` — small API wrapper (fetch + error handling)
- `src/hooks/useGhibliFilms.js` — fetches and normalizes the films list
- `src/hooks/useGhibliFilm.js` — fetches a single film by id (on demand)
- `src/components/SearchBar.jsx` — controlled search input
- `src/components/FilmGrid.jsx` — responsive grid layout
- `src/components/FilmCard.jsx` — film card UI (click to open details)
- `src/components/FilmModal.jsx` — modal that shows film details

## Data Flow (How the App Works)
1. **Initial load (film list)**
   - `App.jsx` calls `useGhibliFilms()`.
   - The hook requests `GET /films`.
   - The response is **normalized** (renames fields like `release_date` → `releaseDate`).
   - The normalized array is stored in React state and rendered in a grid.

2. **Search / filtering (client-side)**
   - Search is a controlled input stored in `query` state.
   - Filtering is done in-memory using `useMemo()` to avoid unnecessary computations.
   - Matches are checked across title, director, and producer.

3. **On-demand details**
   - Clicking a card sets `selectedId`.
   - `FilmModal` mounts and calls `useGhibliFilm(selectedId)`.
   - The hook requests `GET /films/:id` and renders a details view.

## Loading, Errors, and Cancellation
### Loading states
- List fetch: shows **“Loading movies…”**.
- Detail fetch: shows **“Loading details…”**.

### Error handling
- Non-2xx responses throw an error in `fetchJson()`.
- Errors are shown in an alert-style UI.

### AbortController (cancellation)
Both hooks use `AbortController` so that:
- Requests are canceled if the component unmounts.
- Rapid selection changes don’t cause race-condition UI updates.

## How to Run
From the project directory:
1. Install dependencies:
   - `npm install`
2. Start development server:
   - `npm run dev`
3. Build for production:
   - `npm run build`
4. Preview production build:
   - `npm run preview`

## Notes for Submission
Include:
- Full source code folder: `week4-movies-react`
- Report file: `REPORT.md`
- This documentation file: `documentation.md`

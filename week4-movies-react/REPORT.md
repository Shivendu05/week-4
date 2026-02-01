# Week 4 Report: API Integration and Data Handling (Movies Explorer)
## Objective
This Week 4 task is a ReactJS application that integrates with a public API to fetch and display movie data dynamically. The focus is on implementing a solid client-side data handling strategy: asynchronous requests, loading states, error handling, data normalization (processing), and responsive UI rendering.

## API Used
This project uses the **Studio Ghibli public API** (no API key required), hosted at:
- Base URL: `https://ghibliapi.vercel.app`
- All films: `GET /films`
- Single film by id: `GET /films/:id`

This API was chosen because it is free, simple to consume, and returns well-structured JSON for a movies-focused app.

## How Data is Fetched
Data fetching is done using the native **Fetch API** to keep the setup lightweight (no extra dependency). The project has a small API wrapper in `src/api/ghibli.js`:
- `getFilms()` fetches the list of films.
- `getFilmById(id)` fetches details for one film on demand.

### Example: Fetch Wrapper
```js
// src/api/ghibli.js
const BASE_URL = 'https://ghibliapi.vercel.app';

async function fetchJson(url, { signal } = {}) {
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json();
}
```

## Client-Side Data Handling Strategy
### 1) Fetching and Normalizing the List
The list fetch happens once when the app loads using a custom hook: `src/hooks/useGhibliFilms.js`.

Key steps:
- Set `loading = true` before starting the request.
- Clear previous errors.
- Fetch the data.
- **Normalize** the response into a UI-friendly shape (rename fields and keep only needed fields).
- Store the normalized list in state.

Normalization makes rendering easier and reduces coupling to the raw API shape.

### 2) Fetching Details Dynamically
To ensure the app demonstrates dynamic fetching beyond the initial list, the details view fetches a **single film by id** when the user clicks a movie card.

This is handled by `src/hooks/useGhibliFilm.js`, which re-fetches whenever `filmId` changes.

### 3) Request Cancellation (Avoiding Race Conditions)
Both hooks use **AbortController**:
- If the component unmounts, or the selected movie changes quickly, the old request is canceled.
- This prevents updating React state from stale requests and helps avoid memory leaks.

## Loading and Error Handling
The UI displays clear states:
- **Loading state**: Shows “Loading movies…” while the list is being fetched and “Loading details…” while a movie is being fetched.
- **Error state**: Shows a visible error banner with a friendly message.

Errors handled include:
- Network failures
- Non-2xx HTTP status codes (`!response.ok`)
- Aborted requests (ignored by checking for `AbortError`)

## Rendering Strategy
The main rendering flow in `src/App.jsx` is:
1. Fetch film list
2. Allow search filtering in-memory (title/director/producer)
3. Render the grid (`FilmGrid` + `FilmCard`)
4. On selection, open a modal (`FilmModal`) which fetches full film details by id

Components used:
- `SearchBar` – controlled input for filtering
- `FilmGrid` – responsive grid layout
- `FilmCard` – compact movie preview card
- `FilmModal` – details modal with its own loading/error states

## Performance and Responsiveness
- The film list is fetched once and filtered locally using `useMemo()` to avoid unnecessary work on re-renders.
- Images use `loading="lazy"` to reduce initial load.
- Layout is responsive using CSS grid (`auto-fill` + `minmax`).

## Challenges and Resolutions
- **Challenge:** Handling multiple async requests safely.
  - **Resolution:** AbortController is used to cancel requests when they are no longer needed.
- **Challenge:** Keeping the UI independent of the raw API response.
  - **Resolution:** Normalize response objects in hooks before storing them in state.

## How to Run
From the project folder:
1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`
3. Production build: `npm run build`
4. Preview build: `npm run preview`

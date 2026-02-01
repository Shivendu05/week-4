import { useMemo, useState } from 'react';
import './App.css';
import { FilmGrid } from './components/FilmGrid';
import { FilmModal } from './components/FilmModal';
import { SearchBar } from './components/SearchBar';
import { useGhibliFilms } from './hooks/useGhibliFilms';

function App() {
  const { films, loading, error } = useGhibliFilms();
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return films;

    return films.filter((f) => {
      const title = (f.title ?? '').toLowerCase();
      const director = (f.director ?? '').toLowerCase();
      const producer = (f.producer ?? '').toLowerCase();

      return title.includes(q) || director.includes(q) || producer.includes(q);
    });
  }, [films, query]);

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1 className="h1">Movies Explorer</h1>
          <p className="subtitle muted">
            Week 4: API Integration & Data Handling (Studio Ghibli public API)
          </p>
        </div>

        <a className="link" href="https://ghibliapi.vercel.app/" target="_blank" rel="noreferrer">
          API
        </a>
      </header>

      <main className="main">
        <SearchBar value={query} onChange={setQuery} />

        {loading && <p>Loading movies...</p>}
        {error && (
          <div className="alert" role="alert">
            {error}
          </div>
        )}

        {!loading && !error && (
          <>
            <div className="results muted">
              Showing {filtered.length} of {films.length} movies
            </div>
            <FilmGrid films={filtered} onSelect={setSelectedId} />
          </>
        )}
      </main>

      <footer className="footer muted">Tip: Click any movie card to fetch full details.</footer>

      <FilmModal filmId={selectedId} onClose={() => setSelectedId(null)} />
    </div>
  );
}

export default App;

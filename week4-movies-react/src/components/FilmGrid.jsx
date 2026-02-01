import { FilmCard } from './FilmCard';

export function FilmGrid({ films, onSelect }) {
  if (!films.length) {
    return <p className="muted">No movies match your search.</p>;
  }

  return (
    <div className="grid" role="list">
      {films.map((film) => (
        <FilmCard key={film.id} film={film} onSelect={onSelect} />
      ))}
    </div>
  );
}

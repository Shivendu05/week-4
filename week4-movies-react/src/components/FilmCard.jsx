export function FilmCard({ film, onSelect }) {
  return (
    <button
      type="button"
      className="card"
      onClick={() => onSelect(film.id)}
      aria-label={`Open details for ${film.title}`}
    >
      <div className="card__media">
        {film.image ? (
          <img className="card__img" src={film.image} alt={film.title} loading="lazy" />
        ) : (
          <div className="card__img card__img--placeholder" />
        )}
      </div>

      <div className="card__body">
        <div className="card__title">{film.title}</div>
        <div className="card__meta">
          <span>{film.releaseDate}</span>
          <span className="dot" aria-hidden="true">•</span>
          <span>Score: {film.rtScore}</span>
        </div>
        <div className="card__small muted">Director: {film.director}</div>
      </div>
    </button>
  );
}

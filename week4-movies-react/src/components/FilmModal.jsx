import { useEffect } from 'react';
import { useGhibliFilm } from '../hooks/useGhibliFilm';

export function FilmModal({ filmId, onClose }) {
  const { film, loading, error } = useGhibliFilm(filmId);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  if (!filmId) return null;

  return (
    <div className="modal__backdrop" role="dialog" aria-modal="true">
      <div className="modal">
        <div className="modal__header">
          <div>
            <div className="modal__title">Movie Details</div>
            <div className="muted">Fetched on demand by movie id</div>
          </div>
          <button type="button" className="btn" onClick={onClose} aria-label="Close modal">
            Close
          </button>
        </div>

        {loading && <p>Loading details...</p>}
        {error && (
          <div className="alert" role="alert">
            {error}
          </div>
        )}

        {!loading && !error && film && (
          <div className="modal__content">
            {film.movieBanner ? (
              <img className="banner" src={film.movieBanner} alt={`${film.title} banner`} />
            ) : null}

            <div className="modal__grid">
              {film.image ? (
                <img className="poster" src={film.image} alt={film.title} loading="lazy" />
              ) : null}

              <div>
                <h2 className="h2">{film.title}</h2>
                {film.originalTitle ? (
                  <p className="muted">
                    Original title: {film.originalTitle}
                    {film.originalTitleRomanised ? ` (${film.originalTitleRomanised})` : ''}
                  </p>
                ) : null}

                <div className="facts">
                  <div>
                    <span className="fact__label">Release</span>
                    <span className="fact__value">{film.releaseDate}</span>
                  </div>
                  <div>
                    <span className="fact__label">Runtime</span>
                    <span className="fact__value">{film.runningTime} min</span>
                  </div>
                  <div>
                    <span className="fact__label">RT Score</span>
                    <span className="fact__value">{film.rtScore}</span>
                  </div>
                  <div>
                    <span className="fact__label">Director</span>
                    <span className="fact__value">{film.director}</span>
                  </div>
                  <div>
                    <span className="fact__label">Producer</span>
                    <span className="fact__value">{film.producer}</span>
                  </div>
                </div>

                <p className="desc">{film.description}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <button
        type="button"
        className="modal__clickaway"
        aria-label="Close modal"
        onClick={onClose}
      />
    </div>
  );
}

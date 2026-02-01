import { useEffect, useState } from 'react';
import { getFilmById } from '../api/ghibli';

export function useGhibliFilm(filmId) {
  const [film, setFilm] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!filmId) {
      setFilm(null);
      setError(null);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    async function load() {
      try {
        setLoading(true);
        setError(null);

        const f = await getFilmById(filmId, { signal: controller.signal });

        setFilm({
          id: f.id,
          title: f.title,
          originalTitle: f.original_title,
          originalTitleRomanised: f.original_title_romanised,
          description: f.description,
          director: f.director,
          producer: f.producer,
          releaseDate: f.release_date,
          runningTime: f.running_time,
          rtScore: f.rt_score,
          image: f.image,
          movieBanner: f.movie_banner,
        });
      } catch (e) {
        if (e?.name !== 'AbortError') {
          setError(e?.message ?? 'Something went wrong while loading the film.');
        }
      } finally {
        setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, [filmId]);

  return { film, loading, error };
}

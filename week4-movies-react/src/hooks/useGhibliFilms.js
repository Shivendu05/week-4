import { useEffect, useState } from 'react';
import { getFilms } from '../api/ghibli';

export function useGhibliFilms() {
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        setLoading(true);
        setError(null);

        const json = await getFilms({ signal: controller.signal });
        // Normalize to only the fields the UI needs
        const normalized = (json ?? []).map((f) => ({
          id: f.id,
          title: f.title,
          description: f.description,
          director: f.director,
          producer: f.producer,
          releaseDate: f.release_date,
          runningTime: f.running_time,
          rtScore: f.rt_score,
          image: f.image,
          movieBanner: f.movie_banner,
        }));

        setFilms(normalized);
      } catch (e) {
        if (e?.name !== 'AbortError') {
          setError(e?.message ?? 'Something went wrong while loading films.');
        }
      } finally {
        setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, []);

  return { films, loading, error };
}

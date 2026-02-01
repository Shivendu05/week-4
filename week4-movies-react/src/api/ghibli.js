const BASE_URL = 'https://ghibliapi.vercel.app';

async function fetchJson(url, { signal } = {}) {
  const res = await fetch(url, { signal });
  if (!res.ok) {
    // Keep error messages user-friendly but still helpful for debugging
    throw new Error(`Request failed (${res.status})`);
  }
  return res.json();
}

export function getFilms({ signal } = {}) {
  return fetchJson(`${BASE_URL}/films`, { signal });
}

export function getFilmById(id, { signal } = {}) {
  if (!id) throw new Error('Film id is required');
  return fetchJson(`${BASE_URL}/films/${id}`, { signal });
}

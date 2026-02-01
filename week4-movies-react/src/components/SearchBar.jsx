export function SearchBar({ value, onChange }) {
  return (
    <div className="searchbar">
      <label className="searchbar__label" htmlFor="search">
        Search movies
      </label>
      <input
        id="search"
        className="searchbar__input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Type a title, director, or producer..."
        autoComplete="off"
      />
    </div>
  );
}

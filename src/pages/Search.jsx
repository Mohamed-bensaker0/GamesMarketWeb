import { useState } from "react";
import GameCard from "../components/GameCard";

function Search({ games, onSelect, toggleWishlist, isInWishlist }) {
  const [query, setQuery] = useState("");

  const text = query.trim().toLowerCase();
  let results = games;
  if (text !== "") {
    results = games.filter(
      (g) =>
        g.title.toLowerCase().includes(text) ||
        g.genre.toLowerCase().includes(text) ||
        g.platform.toLowerCase().includes(text)
    );
  }

  return (
    <div>
      <h1 className="page-title">Search</h1>
      <input
        className="search-bar"
        type="text"
        placeholder="Search by title, genre or platform..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {results.length === 0 ? (
        <div className="empty">No results for "{query}"</div>
      ) : (
        <div className="grid">
          {results.map((g) => (
            <GameCard
              key={g.id}
              game={g}
              onSelect={onSelect}
              toggleWishlist={toggleWishlist}
              isInWishlist={isInWishlist}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Search;

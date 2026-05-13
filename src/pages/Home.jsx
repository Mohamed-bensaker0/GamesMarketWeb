import { useState } from "react";
import GameCard from "../components/GameCard";
import { platforms } from "../data/games";

function Home({ games, onSelect, toggleWishlist, isInWishlist, user }) {
  const [filter, setFilter] = useState("All");

  // filter games by platform
  let filteredGames = games;
  if (filter !== "All") {
    filteredGames = games.filter((g) => g.platform === filter);
  }

  return (
    <div>
      <h1 className="page-title">Hi {user.name} 👋</h1>
      <p className="page-subtitle">Find your next game</p>

      <div className="chips">
        {platforms.map((p) => (
          <button
            key={p}
            className={p === filter ? "chip active" : "chip"}
            onClick={() => setFilter(p)}
          >
            {p}
          </button>
        ))}
      </div>

      <div className="grid">
        {filteredGames.map((game) => (
          <GameCard
            key={game.id}
            game={game}
            onSelect={onSelect}
            toggleWishlist={toggleWishlist}
            isInWishlist={isInWishlist}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;

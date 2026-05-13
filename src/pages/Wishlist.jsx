import GameCard from "../components/GameCard";

function Wishlist({ wishlist, onSelect, toggleWishlist, isInWishlist }) {
  return (
    <div>
      <h1 className="page-title">My Wishlist</h1>
      <p className="page-subtitle">{wishlist.length} game(s) saved</p>

      {wishlist.length === 0 ? (
        <div className="empty">
          No favorites yet. Click the heart icon on any game to add it here.
        </div>
      ) : (
        <div className="grid">
          {wishlist.map((g) => (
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

export default Wishlist;

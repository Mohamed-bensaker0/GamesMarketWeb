function GameCard({ game, onSelect, toggleWishlist, isInWishlist }) {
  const liked = isInWishlist(game.id);

  function handleHeart(e) {
    e.stopPropagation();
    toggleWishlist(game);
  }

  return (
    <div className="game-card" onClick={() => onSelect(game)}>
      <img src={game.image} alt={game.title} />
      <button
        className={liked ? "heart-btn active" : "heart-btn"}
        onClick={handleHeart}
      >
        {liked ? "♥" : "♡"}
      </button>
      <div className="info">
        <div className="title">{game.title}</div>
        <div className="meta">
          {game.platform} • {game.condition}
        </div>
        <div className="row">
          <span className="price">${game.price.toFixed(2)}</span>
          <span className="rating">★ {game.rating.toFixed(1)}</span>
        </div>
      </div>
    </div>
  );
}

export default GameCard;

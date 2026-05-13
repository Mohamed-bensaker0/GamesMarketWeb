function GameDetails({
  game,
  onBack,
  addToCart,
  goToCheckout,
  toggleWishlist,
  isInWishlist,
}) {
  if (!game) {
    return <div className="empty">Game not found.</div>;
  }

  const liked = isInWishlist(game.id);

  function handleAddToCart() {
    addToCart(game);
    alert(game.title + " was added to your cart!");
  }

  function handleBuyNow() {
    addToCart(game);
    goToCheckout();
  }

  return (
    <div>
      <button className="back-btn" onClick={onBack}>
        ‹ Back
      </button>

      <div className="details">
        <img src={game.image} alt={game.title} />
        <div>
          <h1>{game.title}</h1>
          <div className="meta">
            {game.platform} • {game.genre} • {game.condition}
          </div>

          <div className="price-row">
            <span className="price">${game.price.toFixed(2)}</span>
            <span className="rating">★ {game.rating.toFixed(1)}</span>
          </div>

          <h3>Seller</h3>
          <p>{game.seller}</p>

          <h3>About</h3>
          <p>{game.description}</p>

          <div className="actions">
            <button className="btn-ghost btn" onClick={() => toggleWishlist(game)}>
              {liked ? "♥ In wishlist" : "♡ Add to wishlist"}
            </button>
            <button className="btn-ghost btn" onClick={handleAddToCart}>
              Add to cart
            </button>
            <button className="btn" onClick={handleBuyNow}>
              Buy now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GameDetails;

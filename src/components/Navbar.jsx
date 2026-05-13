function Navbar({ page, setPage, cartCount, user }) {
  return (
    <nav className="navbar">
      <div className="logo" onClick={() => setPage("home")}>
        GamesMarket
      </div>
      <div className="nav-links">
        <button
          className={page === "home" ? "active" : ""}
          onClick={() => setPage("home")}
        >
          Home
        </button>
        <button
          className={page === "search" ? "active" : ""}
          onClick={() => setPage("search")}
        >
          Search
        </button>
        <button
          className={page === "wishlist" ? "active" : ""}
          onClick={() => setPage("wishlist")}
        >
          Wishlist
        </button>
        <button
          className={page === "sell" ? "active" : ""}
          onClick={() => setPage("sell")}
        >
          Sell
        </button>
        <button
          className={page === "cart" ? "active" : ""}
          onClick={() => setPage("cart")}
        >
          Cart
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </button>
        <button
          className={page === "profile" ? "active" : ""}
          onClick={() => setPage("profile")}
        >
          {user.name}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;

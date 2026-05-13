import { useState } from "react";
import games from "./data/games";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import GameDetails from "./pages/GameDetails";
import Search from "./pages/Search";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Profile from "./pages/Profile";
import Wishlist from "./pages/Wishlist";
import Sell from "./pages/Sell";

function App() {
  // user state (null = logged out)
  const [user, setUser] = useState(null);

  // current page
  const [page, setPage] = useState("login");

  // selected game (for details page)
  const [selectedGame, setSelectedGame] = useState(null);

  // games list (so the Sell page can add new ones)
  const [gameList, setGameList] = useState(games);

  // cart and wishlist
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  // ---- auth ----
  function handleLogin(email) {
    setUser({ name: email.split("@")[0], email: email });
    setPage("home");
  }

  function handleRegister(name, email) {
    setUser({ name: name, email: email });
    setPage("home");
  }

  function handleLogout() {
    setUser(null);
    setCart([]);
    setWishlist([]);
    setPage("login");
  }

  // ---- navigation ----
  function goToDetails(game) {
    setSelectedGame(game);
    setPage("details");
  }

  // ---- cart ----
  function addToCart(game) {
    const found = cart.find((item) => item.id === game.id);
    if (found) {
      setCart(
        cart.map((item) =>
          item.id === game.id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...game, qty: 1 }]);
    }
  }

  function removeFromCart(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  function updateQty(id, qty) {
    if (qty < 1) return;
    setCart(cart.map((item) => (item.id === id ? { ...item, qty: qty } : item)));
  }

  function clearCart() {
    setCart([]);
  }

  // ---- wishlist ----
  function toggleWishlist(game) {
    const found = wishlist.find((item) => item.id === game.id);
    if (found) {
      setWishlist(wishlist.filter((item) => item.id !== game.id));
    } else {
      setWishlist([...wishlist, game]);
    }
  }

  function isInWishlist(id) {
    return wishlist.some((item) => item.id === id);
  }

  // ---- sell / listings ----
  function addListing(newGame) {
    const game = {
      ...newGame,
      id: Date.now(),
      rating: 0,
      seller: user ? user.name : "You",
    };
    setGameList([game, ...gameList]);
  }

  // ---- render the right page ----
  // if not logged in, only show login or register
  if (!user) {
    if (page === "register") {
      return <Register onRegister={handleRegister} goToLogin={() => setPage("login")} />;
    }
    return <Login onLogin={handleLogin} goToRegister={() => setPage("register")} />;
  }

  // logged in pages
  let content;
  if (page === "home") {
    content = (
      <Home
        games={gameList}
        onSelect={goToDetails}
        toggleWishlist={toggleWishlist}
        isInWishlist={isInWishlist}
        user={user}
      />
    );
  } else if (page === "details") {
    content = (
      <GameDetails
        game={selectedGame}
        onBack={() => setPage("home")}
        addToCart={addToCart}
        goToCheckout={() => setPage("checkout")}
        toggleWishlist={toggleWishlist}
        isInWishlist={isInWishlist}
      />
    );
  } else if (page === "search") {
    content = (
      <Search
        games={gameList}
        onSelect={goToDetails}
        toggleWishlist={toggleWishlist}
        isInWishlist={isInWishlist}
      />
    );
  } else if (page === "cart") {
    content = (
      <Cart
        cart={cart}
        removeFromCart={removeFromCart}
        updateQty={updateQty}
        goToCheckout={() => setPage("checkout")}
        goToHome={() => setPage("home")}
      />
    );
  } else if (page === "checkout") {
    content = (
      <Checkout
        cart={cart}
        user={user}
        clearCart={clearCart}
        goToHome={() => setPage("home")}
      />
    );
  } else if (page === "wishlist") {
    content = (
      <Wishlist
        wishlist={wishlist}
        onSelect={goToDetails}
        toggleWishlist={toggleWishlist}
        isInWishlist={isInWishlist}
      />
    );
  } else if (page === "sell") {
    content = <Sell addListing={addListing} goToHome={() => setPage("home")} />;
  } else if (page === "profile") {
    content = (
      <Profile
        user={user}
        cart={cart}
        wishlist={wishlist}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <div>
      <Navbar
        page={page}
        setPage={setPage}
        cartCount={cart.length}
        user={user}
      />
      <div className="container">{content}</div>
    </div>
  );
}

export default App;

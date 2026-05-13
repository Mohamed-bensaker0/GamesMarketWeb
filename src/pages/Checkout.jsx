import { useState } from "react";

function Checkout({ cart, user, clearCart, goToHome }) {
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [card, setCard] = useState("");
  const [method, setMethod] = useState("card");

  // total
  let subtotal = 0;
  for (let i = 0; i < cart.length; i++) {
    subtotal = subtotal + cart[i].price * cart[i].qty;
  }
  const shipping = cart.length > 0 ? 4.99 : 0;
  const total = subtotal + shipping;

  function handlePlaceOrder(e) {
    e.preventDefault();
    if (address === "" || city === "") {
      alert("Please fill in your shipping address.");
      return;
    }
    if (method === "card" && card.length < 12) {
      alert("Please enter a valid card number.");
      return;
    }
    alert("Order placed! Thanks " + user.name + " 🎉");
    clearCart();
    goToHome();
  }

  if (cart.length === 0) {
    return (
      <div>
        <h1 className="page-title">Checkout</h1>
        <div className="empty">Your cart is empty.</div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="page-title">Checkout</h1>

      <form className="form-card" onSubmit={handlePlaceOrder} style={{ maxWidth: 600 }}>
        <h2>Shipping</h2>
        <input
          type="text"
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
        <input
          type="text"
          placeholder="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <h2 style={{ marginTop: 16 }}>Payment method</h2>
        <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
          <button
            type="button"
            className={method === "card" ? "btn" : "btn-ghost btn"}
            onClick={() => setMethod("card")}
            style={{ flex: 1 }}
          >
            Card
          </button>
          <button
            type="button"
            className={method === "cod" ? "btn" : "btn-ghost btn"}
            onClick={() => setMethod("cod")}
            style={{ flex: 1 }}
          >
            Cash on delivery
          </button>
        </div>

        {method === "card" && (
          <input
            type="text"
            placeholder="Card number"
            value={card}
            onChange={(e) => setCard(e.target.value)}
          />
        )}

        <h2 style={{ marginTop: 16 }}>Summary</h2>
        <div className="cart-summary" style={{ background: "#0f1117", padding: 12 }}>
          <div className="row">
            <span>Items</span>
            <span>{cart.length}</span>
          </div>
          <div className="row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="row">
            <span>Shipping</span>
            <span>${shipping.toFixed(2)}</span>
          </div>
          <div className="row total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>

        <button className="btn" type="submit" style={{ marginTop: 16 }}>
          Place order
        </button>
      </form>
    </div>
  );
}

export default Checkout;

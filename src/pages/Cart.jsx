function Cart({ cart, removeFromCart, updateQty, goToCheckout, goToHome }) {
  // calculate total
  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    total = total + cart[i].price * cart[i].qty;
  }

  if (cart.length === 0) {
    return (
      <div>
        <h1 className="page-title">Cart</h1>
        <div className="empty">
          <p>Your cart is empty</p>
          <br />
          <button className="btn" onClick={goToHome}>
            Browse games
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="page-title">Cart ({cart.length})</h1>

      {cart.map((item) => (
        <div className="cart-item" key={item.id}>
          <img src={item.image} alt={item.title} />
          <div className="info">
            <div className="title">{item.title}</div>
            <div className="meta">{item.platform}</div>
            <div className="qty">
              <button
                className="qty-btn"
                onClick={() => updateQty(item.id, item.qty - 1)}
              >
                -
              </button>
              <span>{item.qty}</span>
              <button
                className="qty-btn"
                onClick={() => updateQty(item.id, item.qty + 1)}
              >
                +
              </button>
              <button
                className="btn-danger"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          </div>
          <div className="price" style={{ color: "#7c5cff", fontWeight: "bold" }}>
            ${(item.price * item.qty).toFixed(2)}
          </div>
        </div>
      ))}

      <div className="cart-summary">
        <div className="row">
          <span>Subtotal</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <div className="row">
          <span>Shipping</span>
          <span>$4.99</span>
        </div>
        <div className="row total">
          <span>Total</span>
          <span>${(total + 4.99).toFixed(2)}</span>
        </div>
        <button className="btn" onClick={goToCheckout}>
          Go to checkout
        </button>
      </div>
    </div>
  );
}

export default Cart;

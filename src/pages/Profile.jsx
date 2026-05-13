function Profile({ user, cart, wishlist, onLogout }) {
  const firstLetter = user.name.charAt(0).toUpperCase();

  return (
    <div>
      <h1 className="page-title">Profile</h1>

      <div className="profile-card">
        <div className="avatar">{firstLetter}</div>
        <h2>{user.name}</h2>
        <p>{user.email}</p>
      </div>

      <div className="profile-stats">
        <div className="stat">
          <div className="value">{wishlist.length}</div>
          <div className="label">Wishlist</div>
        </div>
        <div className="stat">
          <div className="value">{cart.length}</div>
          <div className="label">Cart</div>
        </div>
        <div className="stat">
          <div className="value">0</div>
          <div className="label">Orders</div>
        </div>
      </div>

      <button className="logout-btn" onClick={onLogout}>
        Log out
      </button>
    </div>
  );
}

export default Profile;

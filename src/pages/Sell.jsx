import { useState } from "react";

function Sell({ addListing, goToHome }) {
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [price, setPrice] = useState("");
  const [platform, setPlatform] = useState("PS5");
  const [condition, setCondition] = useState("Used");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const priceNum = parseFloat(price);
    if (title === "" || genre === "" || !priceNum || priceNum <= 0) {
      alert("Please fill in title, genre and a valid price.");
      return;
    }

    addListing({
      title: title,
      genre: genre,
      price: priceNum,
      platform: platform,
      condition: condition,
      image:
        image !== ""
          ? image
          : "https://cdn.cloudflare.steamstatic.com/steam/apps/570/header.jpg",
      description:
        description !== "" ? description : "No description provided by the seller.",
    });

    alert("Your game has been listed!");
    goToHome();
  }

  return (
    <div>
      <h1 className="page-title">Sell a game</h1>
      <p className="page-subtitle">Fill in the details below to list your game</p>

      <form className="form-card" onSubmit={handleSubmit} style={{ maxWidth: 600 }}>
        <input
          type="text"
          placeholder="Title (e.g. Red Dead Redemption 2)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Genre (e.g. Open World)"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        />

        <label style={{ color: "#9aa3b2", fontSize: 13, marginBottom: 6, display: "block" }}>
          Platform
        </label>
        <select
          value={platform}
          onChange={(e) => setPlatform(e.target.value)}
          style={{
            width: "100%",
            background: "#0f1117",
            color: "#fff",
            border: "1px solid #2a2e3d",
            borderRadius: 8,
            padding: "12px 14px",
            marginBottom: 12,
          }}
        >
          <option value="PS5">PS5</option>
          <option value="Xbox">Xbox</option>
          <option value="PC">PC</option>
          <option value="Switch">Switch</option>
        </select>

        <label style={{ color: "#9aa3b2", fontSize: 13, marginBottom: 6, display: "block" }}>
          Condition
        </label>
        <select
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          style={{
            width: "100%",
            background: "#0f1117",
            color: "#fff",
            border: "1px solid #2a2e3d",
            borderRadius: 8,
            padding: "12px 14px",
            marginBottom: 12,
          }}
        >
          <option value="New">New</option>
          <option value="Used">Used</option>
        </select>

        <input
          type="number"
          step="0.01"
          placeholder="Price (USD)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <input
          type="text"
          placeholder="Image URL (optional)"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
        <textarea
          placeholder="Tell buyers about your game..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows="4"
        />

        <button className="btn" type="submit">
          Publish listing
        </button>
      </form>
    </div>
  );
}

export default Sell;

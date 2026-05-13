// All game cover images come from Steam's CDN
const games = [
  {
    id: 1,
    title: "Elden Ring",
    platform: "PS5",
    genre: "Action RPG",
    price: 49.99,
    condition: "New",
    seller: "GameHub",
    rating: 4.9,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg",
    description:
      "A vast open-world action RPG developed by FromSoftware. Explore the Lands Between and become Elden Lord.",
  },
  {
    id: 2,
    title: "Stardew Valley",
    platform: "Switch",
    genre: "Farming Sim",
    price: 14.99,
    condition: "New",
    seller: "IndieVault",
    rating: 4.9,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/413150/header.jpg",
    description:
      "Inherit your grandfather's old farm plot and turn it into a thriving home in this charming pixel-art life sim.",
  },
  {
    id: 3,
    title: "Cyberpunk 2077",
    platform: "PC",
    genre: "RPG",
    price: 29.99,
    condition: "Used",
    seller: "RetroGamer",
    rating: 4.3,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg",
    description:
      "An open-world action-adventure RPG set in the dystopian Night City.",
  },
  {
    id: 4,
    title: "Halo Infinite",
    platform: "Xbox",
    genre: "FPS",
    price: 39.99,
    condition: "New",
    seller: "XboxDeals",
    rating: 4.5,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1240440/header.jpg",
    description:
      "Master Chief returns in the most expansive Halo campaign yet.",
  },
  {
    id: 5,
    title: "Marvel's Spider-Man Remastered",
    platform: "PS5",
    genre: "Action",
    price: 39.99,
    condition: "New",
    seller: "PlayCenter",
    rating: 4.8,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1817070/header.jpg",
    description:
      "Swing through Marvel's New York as Spider-Man in this acclaimed action-adventure remaster.",
  },
  {
    id: 6,
    title: "FIFA 24",
    platform: "PS5",
    genre: "Sports",
    price: 34.99,
    condition: "Used",
    seller: "SportsBay",
    rating: 4.1,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2195250/header.jpg",
    description: "The latest installment of the world-renowned football game.",
  },
  {
    id: 7,
    title: "Hollow Knight",
    platform: "PC",
    genre: "Metroidvania",
    price: 14.99,
    condition: "New",
    seller: "IndieVault",
    rating: 4.9,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/367520/header.jpg",
    description:
      "A challenging 2D action-adventure in a vast interconnected world.",
  },
  {
    id: 8,
    title: "Hades",
    platform: "Switch",
    genre: "Roguelike",
    price: 24.99,
    condition: "New",
    seller: "IndieVault",
    rating: 4.9,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1145360/header.jpg",
    description:
      "Defy the god of the dead as you hack and slash out of the Underworld in this award-winning roguelike.",
  },
];

export default games;
export const platforms = ["All", "PS5", "Xbox", "PC", "Switch"];

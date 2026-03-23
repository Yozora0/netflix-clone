import { useNavigate } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";

export default function Favorites() {
  const { favorites } = useFavorites();
  const navigate = useNavigate();

  return (
    <div style={{ background: "#141414", minHeight: "100vh" }}>
      <Navbar />
      <div style={{ padding: "100px 4% 40px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: 700, marginBottom: "32px" }}>
          Mes favoris
        </h1>

        {favorites.length === 0 ? (
          <div
            style={{ textAlign: "center", padding: "80px", color: "#b3b3b3" }}
          >
            <p style={{ fontSize: "48px", marginBottom: "16px" }}>🎬</p>
            <p style={{ fontSize: "20px", marginBottom: "8px" }}>
              Aucun favori pour l'instant
            </p>
            <p style={{ fontSize: "14px", marginBottom: "24px" }}>
              Ajoute des films depuis leur page de détail.
            </p>
            <button
              onClick={() => navigate("/")}
              style={{
                padding: "12px 28px",
                borderRadius: "4px",
                border: "none",
                background: "#e50914",
                color: "#fff",
                fontSize: "15px",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Explorer les films
            </button>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
              gap: "16px",
            }}
          >
            {favorites.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

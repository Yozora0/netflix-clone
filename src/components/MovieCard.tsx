import { useNavigate } from "react-router-dom";
import type { Movie } from "../types/tmdb";
import { IMG_BASE } from "../services/tmdb";

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const navigate = useNavigate();
  const title = movie.title ?? movie.name ?? "Sans titre";
  const type = movie.media_type === "tv" || movie.name ? "tv" : "movie";

  function handleClick() {
    navigate(`/detail/${type}/${movie.id}`);
  }

  if (!movie.poster_path) return null;

  return (
    <div
      onClick={handleClick}
      style={{
        position: "relative",
        flexShrink: 0,
        width: "160px",
        borderRadius: "4px",
        overflow: "hidden",
        cursor: "pointer",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = "scale(1.08)";
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "0 8px 24px rgba(0,0,0,0.6)";
        (e.currentTarget as HTMLDivElement).style.zIndex = "10";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = "scale(1)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
        (e.currentTarget as HTMLDivElement).style.zIndex = "1";
      }}
    >
      <img
        src={`${IMG_BASE}${movie.poster_path}`}
        alt={title}
        style={{
          width: "100%",
          aspectRatio: "2/3",
          objectFit: "cover",
          display: "block",
        }}
        loading="lazy"
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 50%)",
          opacity: 0,
          transition: "opacity 0.3s ease",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "12px",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = "0")}
      >
        <p style={{ fontSize: "12px", fontWeight: 600, lineHeight: 1.3 }}>
          {title}
        </p>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            marginTop: "4px",
          }}
        >
          <span style={{ color: "#f5c518", fontSize: "11px" }}>★</span>
          <span style={{ fontSize: "11px", color: "#b3b3b3" }}>
            {movie.vote_average.toFixed(1)}
          </span>
        </div>
      </div>
    </div>
  );
}

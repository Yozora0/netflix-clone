import { useNavigate } from "react-router-dom";
import { IMG_ORIGINAL } from "../services/tmdb";
import type { Movie } from "../types/tmdb";

interface HeroBannerProps {
  movie: Movie;
}

export default function HeroBanner({ movie }: HeroBannerProps) {
  const navigate = useNavigate();
  const title = movie.title ?? movie.name ?? "Sans titre";
  const type = movie.media_type === "tv" || movie.name ? "tv" : "movie";

  return (
    <div
      style={{
        position: "relative",
        height: "85vh",
        minHeight: "500px",
        overflow: "hidden",
      }}
    >
      <img
        src={`${IMG_ORIGINAL}${movie.backdrop_path}`}
        alt={title}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "top",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `
          linear-gradient(to right, rgba(20,20,20,0.9) 30%, transparent 70%),
          linear-gradient(to top, rgba(20,20,20,1) 0%, transparent 40%)
        `,
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: "30%",
          left: "4%",
          maxWidth: "500px",
          animation: "fadeIn 0.8s ease",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(28px, 4vw, 56px)",
            fontWeight: 900,
            lineHeight: 1.1,
            marginBottom: "16px",
            textShadow: "2px 2px 8px rgba(0,0,0,0.5)",
          }}
        >
          {title}
        </h1>

        <p
          style={{
            fontSize: "16px",
            color: "#e5e5e5",
            lineHeight: 1.6,
            marginBottom: "24px",
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {movie.overview || "Aucune description disponible."}
        </p>

        <div style={{ display: "flex", gap: "12px" }}>
          <button
            onClick={() => navigate(`/detail/${type}/${movie.id}`)}
            style={{
              padding: "12px 28px",
              borderRadius: "4px",
              border: "none",
              background: "#fff",
              color: "#000",
              fontSize: "16px",
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              gap: "8px",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#ccc")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#fff")}
          >
            ▶ Lecture
          </button>
          <button
            onClick={() => navigate(`/detail/${type}/${movie.id}`)}
            style={{
              padding: "12px 28px",
              borderRadius: "4px",
              border: "none",
              background: "rgba(109,109,110,0.7)",
              color: "#fff",
              fontSize: "16px",
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              gap: "8px",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "rgba(109,109,110,0.4)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "rgba(109,109,110,0.7)")
            }
          >
            ℹ Plus d'infos
          </button>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: "30%",
          right: "4%",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <span style={{ color: "#f5c518", fontSize: "18px" }}>★</span>
        <span style={{ fontSize: "20px", fontWeight: 700 }}>
          {movie.vote_average.toFixed(1)}
        </span>
      </div>
    </div>
  );
}

import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import MovieRow from "../components/MovieRow";
import Navbar from "../components/Navbar";
import TrailerModal from "../components/TrailerModal";
import { useFavorites } from "../context/FavoritesContext";
import { useFetch } from "../hooks/useFetch";
import { IMG_BASE, IMG_ORIGINAL, tmdb } from "../services/tmdb";
import type {
  ApiResponse,
  Cast,
  Movie,
  MovieDetail,
  Video,
} from "../types/tmdb";

export default function Detail() {
  const { type, id } = useParams<{ type: string; id: string }>();
  const navigate = useNavigate();
  const numId = Number(id);
  const isMovie = type === "movie";
  const [showTrailer, setShowTrailer] = useState(false);
  const [favoriteHovered, setFavoriteHovered] = useState(false);
  const { isFavorite, toggleFavorite } = useFavorites();

  const detail = useFetch<MovieDetail>(
    () => (isMovie ? tmdb.getMovieDetail(numId) : tmdb.getSerieDetail(numId)),
    [id, type],
  );
  const credits = useFetch<{ cast: Cast[] }>(
    () => (isMovie ? tmdb.getMovieCredits(numId) : tmdb.getSerieCredits(numId)),
    [id, type],
  );
  const videos = useFetch<{ results: Video[] }>(
    () => (isMovie ? tmdb.getMovieVideos(numId) : tmdb.getSerieVideos(numId)),
    [id, type],
  );
  const similar = useFetch<ApiResponse<Movie>>(
    () => tmdb.getSimilar(numId, isMovie ? "movie" : "tv"),
    [id, type],
  );

  const movie = detail.data;
  const trailer = videos.data?.results.find(
    (v) => v.type === "Trailer" && v.site === "YouTube",
  );
  const cast = credits.data?.cast.slice(0, 8) ?? [];
  const favorited = movie ? isFavorite(movie.id) : false;

  if (detail.loading)
    return (
      <div
        style={{
          background: "#141414",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Navbar />
        <div
          style={{
            width: "48px",
            height: "48px",
            borderRadius: "50%",
            border: "4px solid #e50914",
            borderTopColor: "transparent",
            animation: "spin 0.8s linear infinite",
          }}
        />
      </div>
    );

  if (!movie) return null;

  const title = movie.title ?? movie.name ?? "Sans titre";
  const year = (movie.release_date ?? movie.first_air_date ?? "").slice(0, 4);
  const duration = movie.runtime
    ? `${Math.floor(movie.runtime / 60)}h${movie.runtime % 60}m`
    : movie.number_of_seasons
      ? `${movie.number_of_seasons} saison${movie.number_of_seasons > 1 ? "s" : ""}`
      : "";

  return (
    <div style={{ background: "#141414", minHeight: "100vh" }}>
      <Navbar />

      {showTrailer && trailer && (
        <TrailerModal
          videoKey={trailer.key}
          onClose={() => setShowTrailer(false)}
        />
      )}

      <div style={{ position: "relative", height: "70vh", overflow: "hidden" }}>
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
            linear-gradient(to right, rgba(20,20,20,0.95) 35%, transparent 70%),
            linear-gradient(to top, rgba(20,20,20,1) 0%, transparent 40%)
          `,
          }}
        />

        <div
          style={{
            position: "absolute",
            bottom: "10%",
            left: "4%",
            maxWidth: "550px",
            animation: "fadeIn 0.6s ease",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "8px",
              marginBottom: "12px",
              flexWrap: "wrap",
            }}
          >
            {movie.genres?.map((g) => (
              <span
                key={g.id}
                style={{
                  padding: "4px 10px",
                  borderRadius: "20px",
                  border: "1px solid #e50914",
                  fontSize: "12px",
                  color: "#e50914",
                }}
              >
                {g.name}
              </span>
            ))}
          </div>

          <h1
            style={{
              fontSize: "clamp(24px, 3.5vw, 48px)",
              fontWeight: 900,
              lineHeight: 1.1,
              marginBottom: "12px",
            }}
          >
            {title}
          </h1>

          <div
            style={{
              display: "flex",
              gap: "16px",
              alignItems: "center",
              marginBottom: "16px",
              flexWrap: "wrap",
            }}
          >
            <span style={{ color: "#f5c518", fontWeight: 700 }}>
              ★ {movie.vote_average.toFixed(1)}
            </span>
            {year && (
              <span style={{ color: "#b3b3b3", fontSize: "14px" }}>{year}</span>
            )}
            {duration && (
              <span style={{ color: "#b3b3b3", fontSize: "14px" }}>
                {duration}
              </span>
            )}
            {movie.status && (
              <span
                style={{
                  padding: "2px 8px",
                  borderRadius: "4px",
                  background:
                    movie.status === "Released" ? "#1db954" : "#e87c03",
                  fontSize: "12px",
                  fontWeight: 600,
                }}
              >
                {movie.status}
              </span>
            )}
          </div>

          <p
            style={{
              fontSize: "15px",
              color: "#e5e5e5",
              lineHeight: 1.7,
              marginBottom: "24px",
            }}
          >
            {movie.overview || "Aucune description disponible."}
          </p>

          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            {trailer && (
              <button
                onClick={() => setShowTrailer(true)}
                style={{
                  padding: "12px 28px",
                  borderRadius: "4px",
                  border: "none",
                  background: "#e50914",
                  color: "#fff",
                  fontSize: "15px",
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  transition: "background 0.2s",
                  whiteSpace: "nowrap",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#b00710")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "#e50914")
                }
              >
                ▶ Voir la bande-annonce
              </button>
            )}

            <button
              onClick={() => navigate(-1)}
              style={{
                padding: "12px 28px",
                borderRadius: "4px",
                border: "none",
                background: "rgba(109,109,110,0.7)",
                color: "#fff",
                fontSize: "15px",
                fontWeight: 700,
                transition: "background 0.2s",
                whiteSpace: "nowrap",
                cursor: "pointer",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "rgba(109,109,110,0.4)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "rgba(109,109,110,0.7)")
              }
            >
              ← Retour
            </button>

            <button
              onClick={() => toggleFavorite(movie)}
              onMouseEnter={() => setFavoriteHovered(true)}
              onMouseLeave={() => setFavoriteHovered(false)}
              style={{
                padding: "12px 28px",
                borderRadius: "4px",
                border: `2px solid ${favorited ? "#f5c518" : "#fff"}`,
                background: favorited
                  ? "rgba(245,197,24,0.15)"
                  : favoriteHovered
                    ? "rgba(255,255,255,0.1)"
                    : "transparent",
                color: "#fff",
                fontSize: "15px",
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                gap: "8px",
                transition: "all 0.3s",
                whiteSpace: "nowrap",
                cursor: "pointer",
              }}
            >
              <span style={{ color: "#f5c518", fontSize: "18px" }}>★</span>
              {favorited ? "Retirer des favoris" : "Ajouter aux favoris"}
            </button>
          </div>
        </div>
      </div>

      <div style={{ padding: "40px 4%" }}>
        {cast.length > 0 && (
          <div style={{ marginBottom: "48px" }}>
            <h2
              style={{
                fontSize: "20px",
                fontWeight: 600,
                marginBottom: "20px",
              }}
            >
              Casting principal
            </h2>
            <div
              style={{
                display: "flex",
                gap: "16px",
                overflowX: "auto",
                paddingBottom: "8px",
              }}
            >
              {cast.map((actor) => (
                <div
                  key={actor.id}
                  style={{ flexShrink: 0, width: "100px", textAlign: "center" }}
                >
                  {actor.profile_path ? (
                    <img
                      src={`${IMG_BASE}${actor.profile_path}`}
                      alt={actor.name}
                      style={{
                        width: "100px",
                        height: "100px",
                        borderRadius: "50%",
                        objectFit: "cover",
                        marginBottom: "8px",
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: "100px",
                        height: "100px",
                        borderRadius: "50%",
                        background: "#333",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "28px",
                        marginBottom: "8px",
                      }}
                    >
                      👤
                    </div>
                  )}
                  <p
                    style={{
                      fontSize: "12px",
                      fontWeight: 600,
                      lineHeight: 1.3,
                    }}
                  >
                    {actor.name}
                  </p>
                  <p
                    style={{
                      fontSize: "11px",
                      color: "#b3b3b3",
                      marginTop: "2px",
                    }}
                  >
                    {actor.character}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {similar.data?.results && similar.data.results.length > 0 && (
          <MovieRow title="Titres similaires" movies={similar.data.results} />
        )}
      </div>
    </div>
  );
}

import { useCallback, useState } from "react";
import MovieCard from "../components/MovieCard";
import Navbar from "../components/Navbar";
import { tmdb } from "../services/tmdb";
import type { ApiResponse, Movie } from "../types/tmdb";

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const handleSearch = useCallback(async (q: string, p = 1) => {
    if (!q.trim()) {
      setResults([]);
      setSearched(false);
      return;
    }
    setLoading(true);
    try {
      const data: ApiResponse<Movie> = await tmdb.search(q, p);
      setResults(data.results.filter((m) => m.poster_path));
      setTotalPages(Math.min(data.total_pages, 10));
      setSearched(true);
      setPage(p);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    setQuery(val);
    setPage(1);
    const timeout = setTimeout(() => handleSearch(val, 1), 500);
    return () => clearTimeout(timeout);
  }

  function handlePageChange(newPage: number) {
    handleSearch(query, newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div style={{ background: "#141414", minHeight: "100vh" }}>
      <Navbar />

      <div style={{ padding: "100px 4% 40px" }}>
        <div
          style={{
            maxWidth: "600px",
            margin: "0 auto 40px",
            position: "relative",
          }}
        >
          <span
            style={{
              position: "absolute",
              left: "16px",
              top: "50%",
              transform: "translateY(-50%)",
              fontSize: "20px",
              color: "#b3b3b3",
            }}
          >
            🔍
          </span>
          <input
            autoFocus
            type="text"
            placeholder="Rechercher un film, une série..."
            value={query}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "16px 16px 16px 52px",
              borderRadius: "4px",
              border: "2px solid #333",
              background: "#1f1f1f",
              color: "#fff",
              fontSize: "16px",
              outline: "none",
              transition: "border-color 0.2s",
            }}
            onFocus={(e) => (e.currentTarget.style.borderColor = "#e50914")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "#333")}
          />
        </div>

        {loading && (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              padding: "40px",
            }}
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                border: "4px solid #e50914",
                borderTopColor: "transparent",
                animation: "spin 0.8s linear infinite",
              }}
            />
          </div>
        )}

        {!loading && searched && results.length === 0 && (
          <div
            style={{ textAlign: "center", padding: "60px", color: "#b3b3b3" }}
          >
            <p style={{ fontSize: "20px", marginBottom: "8px" }}>
              Aucun résultat pour "{query}"
            </p>
            <p style={{ fontSize: "14px" }}>
              Essaie un autre titre ou mot-clé.
            </p>
          </div>
        )}

        {!loading && results.length > 0 && (
          <>
            <p
              style={{
                color: "#b3b3b3",
                fontSize: "14px",
                marginBottom: "24px",
              }}
            >
              Page {page} sur {totalPages} — "{query}"
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
                gap: "16px",
                marginBottom: "40px",
              }}
            >
              {results.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "8px",
                flexWrap: "wrap",
              }}
            >
              <button
                onClick={() => handlePageChange(page - 1)}
                disabled={page === 1}
                style={{
                  padding: "8px 16px",
                  borderRadius: "4px",
                  border: "none",
                  background: page === 1 ? "#333" : "#e50914",
                  color: page === 1 ? "#666" : "#fff",
                  cursor: page === 1 ? "not-allowed" : "pointer",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              >
                ← Précédent
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter(
                  (p) => p === 1 || p === totalPages || Math.abs(p - page) <= 2,
                )
                .reduce<(number | string)[]>((acc, p, i, arr) => {
                  if (i > 0 && (p as number) - (arr[i - 1] as number) > 1)
                    acc.push("...");
                  acc.push(p);
                  return acc;
                }, [])
                .map((p, i) =>
                  typeof p === "string" ? (
                    <span
                      key={`dots-${i}`}
                      style={{ color: "#666", padding: "0 4px" }}
                    >
                      …
                    </span>
                  ) : (
                    <button
                      key={p}
                      onClick={() => handlePageChange(p)}
                      style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "4px",
                        border: "none",
                        background: p === page ? "#e50914" : "#1f1f1f",
                        color: p === page ? "#fff" : "#b3b3b3",
                        cursor: "pointer",
                        fontSize: "14px",
                        transition: "background 0.2s",
                      }}
                    >
                      {p}
                    </button>
                  ),
                )}

              <button
                onClick={() => handlePageChange(page + 1)}
                disabled={page === totalPages}
                style={{
                  padding: "8px 16px",
                  borderRadius: "4px",
                  border: "none",
                  background: page === totalPages ? "#333" : "#e50914",
                  color: page === totalPages ? "#666" : "#fff",
                  cursor: page === totalPages ? "not-allowed" : "pointer",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              >
                Suivant →
              </button>
            </div>
          </>
        )}

        {!searched && !loading && (
          <div
            style={{ textAlign: "center", padding: "60px", color: "#b3b3b3" }}
          >
            <p style={{ fontSize: "48px", marginBottom: "16px" }}>🎬</p>
            <p style={{ fontSize: "20px" }}>Que veux-tu regarder ce soir ?</p>
          </div>
        )}
      </div>
    </div>
  );
}

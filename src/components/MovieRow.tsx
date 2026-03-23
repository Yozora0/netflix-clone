import { useRef } from "react";
import type { Movie } from "../types/tmdb";
import MovieCard from "./MovieCard";

interface MovieRowProps {
  title: string;
  movies: Movie[];
}

export default function MovieRow({ title, movies }: MovieRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);

  function scroll(dir: "left" | "right") {
    if (!rowRef.current) return;
    rowRef.current.scrollBy({
      left: dir === "left" ? -600 : 600,
      behavior: "smooth",
    });
  }

  return (
    <div style={{ marginBottom: "40px", padding: "0 4%" }}>
      <h2
        style={{
          fontSize: "20px",
          fontWeight: 600,
          marginBottom: "16px",
          color: "#e5e5e5",
        }}
      >
        {title}
      </h2>

      <div style={{ position: "relative" }}>
        <button
          onClick={() => scroll("left")}
          style={{
            position: "absolute",
            left: "-20px",
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 10,
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            border: "none",
            background: "rgba(20,20,20,0.8)",
            color: "#fff",
            fontSize: "18px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "background 0.2s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "rgba(229,9,20,0.8)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "rgba(20,20,20,0.8)")
          }
        >
          ‹
        </button>

        <div
          ref={rowRef}
          style={{
            display: "flex",
            gap: "8px",
            overflowX: "auto",
            scrollbarWidth: "none",
            paddingBottom: "8px",
          }}
        >
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>

        <button
          onClick={() => scroll("right")}
          style={{
            position: "absolute",
            right: "-20px",
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 10,
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            border: "none",
            background: "rgba(20,20,20,0.8)",
            color: "#fff",
            fontSize: "18px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "background 0.2s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "rgba(229,9,20,0.8)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "rgba(20,20,20,0.8)")
          }
        >
          ›
        </button>
      </div>
    </div>
  );
}
